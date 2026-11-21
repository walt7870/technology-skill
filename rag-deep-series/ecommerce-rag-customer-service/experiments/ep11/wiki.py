"""Scoped local Wiki lifecycle, with trusted review and immutable source versions."""

from dataclasses import dataclass, asdict
from datetime import date
import hashlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from app.access import Principal, can_read_document, validate_id
from app.models import Chunk


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()


@dataclass(frozen=True)
class Source:
    id: str
    version: str
    text: str
    tenant: str
    owner: str | None
    effective_from: str
    effective_to: str | None = None

    def __post_init__(self):
        for value in (self.id, self.version, self.tenant):
            validate_id(value)
        if self.owner is not None:
            validate_id(self.owner)
        if not isinstance(self.text, str) or not self.text.strip():
            raise ValueError("Source text required")
        start = date.fromisoformat(self.effective_from)
        if self.effective_to and date.fromisoformat(self.effective_to) <= start:
            raise ValueError("Invalid effective interval")

    @property
    def metadata(self):
        return {"tenant": self.tenant, "owner": self.owner,
                "visibility": "owner-private" if self.owner else "tenant-public",
                "effective_from": self.effective_from, "effective_to": self.effective_to,
                "version": self.version}


@dataclass(frozen=True)
class Reference:
    source_id: str
    version: str
    span: tuple[int, int]
    quote: str
    source_sha256: str


@dataclass(frozen=True)
class Claim:
    id: str
    page: str
    subject: str
    predicate: str
    value: str
    text: str
    references: tuple[Reference, ...]


class Wiki:
    """Not an HTTP auth service or a semantic truth checker; mutations are trusted."""

    def __init__(self, root):
        self.root = Path(root)
        if self.root.exists() and any(self.root.iterdir()):
            raise ValueError("Use a new run directory; preserve previous evidence")
        self.root.mkdir(parents=True, exist_ok=True)
        (self.root / "raw").mkdir()
        self._sources, self._claims, self._decisions = {}, {}, {}
        self._withdrawn, self._pages, self._links = set(), {}, {}
        self._events, self._cache = [], {}
        self.epoch = 0

    def _change(self, operation, ids):
        self.epoch += 1
        self._cache.clear()
        event = {"sequence": len(self._events)+1, "epoch": self.epoch,
                 "operation": operation, "ids": list(ids)}
        self._events.append(event)
        with (self.root / "log.jsonl").open("a") as stream:
            stream.write(json.dumps(event, ensure_ascii=False) + "\n")

    def ingest(self, source):
        if not isinstance(source, Source):
            raise ValueError("Trusted Source required")
        old = self._sources.get(source.id)
        if old is not None:
            if old != source:
                raise ValueError("Source version is immutable; import a new ID")
            return False
        path = self.root / "raw" / (source.id + ".json")
        with path.open("x") as stream:
            json.dump({**asdict(source), "sha256": digest(source.text)}, stream,
                      ensure_ascii=False, indent=2)
        self._sources[source.id] = source
        self._change("ingest", [source.id])
        return True

    def add_page(self, page, title, links=()):
        validate_id(page)
        if not isinstance(title, str) or not title.strip():
            raise ValueError("Page title required")
        targets = tuple(validate_id(link) for link in links)
        if page in self._pages:
            raise ValueError("Page already exists")
        self._pages[page], self._links[page] = title, targets
        self._change("page", [page])

    def _verify_reference(self, ref):
        if not isinstance(ref, Reference) or ref.source_id in self._withdrawn:
            return False
        source = self._sources.get(ref.source_id)
        if source is None or source.version != ref.version:
            return False
        if not isinstance(ref.span, tuple) or len(ref.span) != 2:
            return False
        start, end = ref.span
        if any(isinstance(n, bool) or not isinstance(n, int) for n in (start, end)):
            return False
        return (0 <= start < end <= len(source.text) and
                source.text[start:end] == ref.quote and
                ref.source_sha256 == digest(source.text))

    def propose(self, claim):
        if not isinstance(claim, Claim):
            raise ValueError("Typed claim required")
        for value in (claim.id, claim.page, claim.subject, claim.predicate):
            validate_id(value)
        if claim.page not in self._pages or claim.id in self._claims:
            raise ValueError("Missing page or duplicate claim")
        if not claim.references or any(not self._verify_reference(r) for r in claim.references):
            raise ValueError("Invalid source span/version/hash or withdrawn source")
        if any(not isinstance(s, str) or not s.strip() for s in (claim.value, claim.text)):
            raise ValueError("Claim value and text required")
        self._claims[claim.id] = claim
        self._change("proposal", [claim.id])

    def review(self, claim_id, reviewer, accepted, reason):
        validate_id(reviewer)
        if type(accepted) is not bool or not isinstance(reason, str) or not reason.strip():
            raise ValueError("Explicit decision and reason required")
        claim = self._claims[claim_id]
        if any(not self._verify_reference(r) for r in claim.references):
            raise ValueError("Cannot approve invalid/withdrawn provenance")
        if claim_id in self._decisions:
            raise ValueError("Preserve review; revise via a new claim ID")
        self._decisions[claim_id] = {"reviewer": reviewer, "accepted": accepted,
                                    "reason": reason, "claim_sha256": digest(json.dumps(asdict(claim), sort_keys=True))}
        self._change("approve" if accepted else "reject", [claim_id])

    def _readable(self, claim, principal, day):
        # Every source must allow the reader: mixed-source ACLs are an intersection.
        return all(self._verify_reference(r) and can_read_document(
            principal, self._sources[r.source_id].metadata, day
        ) for r in claim.references)

    def visible_sources(self, principal, day):
        date.fromisoformat(day)
        if not isinstance(principal, Principal):
            raise ValueError("Trusted Principal required")
        return [s for s in self._sources.values() if s.id not in self._withdrawn and
                can_read_document(principal, s.metadata, day)]

    def conflicts(self, principal, day):
        groups = {}
        for claim in self._claims.values():
            decision = self._decisions.get(claim.id)
            if decision is not None and not decision["accepted"]:
                continue
            if self._readable(claim, principal, day):
                groups.setdefault((claim.subject, claim.predicate), []).append(claim)
        return {key: rows for key, rows in groups.items() if len({c.value for c in rows}) > 1}

    def evidence(self, principal, day):
        self.visible_sources(principal, day)
        blocked = set(self.conflicts(principal, day))
        return [c for c in self._claims.values() if
                self._decisions.get(c.id, {}).get("accepted") is True and
                self._readable(c, principal, day) and
                (c.subject, c.predicate) not in blocked]

    def chunks(self, principal, day, mode):
        if mode not in {"raw", "wiki", "joint"}:
            raise ValueError("Unknown retrieval mode")
        rows = []
        if mode in {"raw", "joint"}:
            rows.extend(Chunk(s.id, s.id, s.text, s.metadata) for s in self.visible_sources(principal, day))
        if mode in {"wiki", "joint"}:
            for c in self.evidence(principal, day):
                provenance = "；".join(f"{r.source_id}/{r.version} span={r.span}" for r in c.references)
                rows.append(Chunk(c.id, c.page, c.text + "\n依据：" + provenance,
                                  {"effective_from": day, "source_ids": [r.source_id for r in c.references], "page": c.page}))
        return rows

    def view(self, principal, day):
        claims = self.evidence(principal, day)
        page_ids = {c.page for c in claims}
        pages = {}
        for page in sorted(page_ids):
            body = "# " + self._pages[page] + "\n\n"
            for c in claims:
                if c.page == page:
                    body += f"- [{c.id}] {c.text}\n"
                    body += "  依据：" + "; ".join(
                        f"{r.source_id}/{r.version} [{r.span[0]}:{r.span[1]}]" for r in c.references) + "\n"
            body += "\n关联：" + ", ".join(f"[{p}]({p}.md)" for p in self._links[page] if p in page_ids) + "\n"
            pages[page] = body
        index = "# 当前可读知识页\n\n" + "\n".join(f"- [{self._pages[p]}]({p}.md)" for p in sorted(page_ids))
        return {"epoch": self.epoch, "index.md": index, "pages": pages}

    def dependencies(self, source_id):
        claims = [c for c in self._claims.values() if any(r.source_id == source_id for r in c.references)]
        return {"claims": sorted(c.id for c in claims), "pages": sorted({c.page for c in claims})}

    def withdraw(self, source_id):
        if source_id not in self._sources:
            raise ValueError("Unknown source")
        impact = self.dependencies(source_id)
        if source_id not in self._withdrawn:
            self._withdrawn.add(source_id)
            self._change("withdraw", [source_id]+impact["claims"])
        return impact

    def lint(self, principal, day):
        findings = []
        readable = [c for c in self._claims.values() if self._readable(c, principal, day)]
        for c in readable:
            if c.id not in self._decisions:
                findings.append({"code": "unreviewed_claim", "claim": c.id})
        for key, claims in self.conflicts(principal, day).items():
            findings.append({"code": "conflicting_values", "key": list(key), "claims": [c.id for c in claims]})
        visible_pages = set(self.view(principal, day)["pages"])
        incoming = {p for origin in visible_pages for p in self._links[origin] if p in visible_pages}
        for page in sorted(visible_pages):
            if page not in incoming:
                findings.append({"code": "orphan_page", "page": page})
            for target in self._links[page]:
                if target not in self._pages:
                    findings.append({"code": "dangling_link", "page": page, "target": target})
        return {"epoch": self.epoch, "findings": findings,
                "limits": "Structural/state lint, not semantic truth or completeness proof"}

    def cached(self, principal, day, question, mode, compute):
        self.visible_sources(principal, day)
        key = (principal, day, self.epoch, question, mode)
        if key in self._cache:
            return self._cache[key], True
        result = compute()
        self._cache[key] = result
        return result, False

    def snapshot(self):
        return {"epoch": self.epoch, "sources": [asdict(s) for s in self._sources.values()],
                "claims": [asdict(c) for c in self._claims.values()],
                "reviews": dict(self._decisions), "withdrawn": sorted(self._withdrawn),
                "events": list(self._events)}
