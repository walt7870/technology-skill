"""Required-source gate for four trusted teaching intents, not a general classifier."""

from datetime import date
import json
from pathlib import Path
import sys

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT))
from app.access import Principal, can_read_document
from wiki import digest


REQUIRED={"returns":{"returns-old","returns-new"},"shipping":{"shipping"},
          "accessory":{"accessory"},"private":{"private-b"}}


def source_ids(evidence, snapshot, principal, day):
    """Revalidate all claim references, approval and source visibility before use."""
    if not isinstance(principal,Principal):
        raise ValueError("Trusted Principal required")
    date.fromisoformat(day)
    sources={s["id"]:s for s in snapshot["sources"]}
    claims={c["id"]:c for c in snapshot["claims"]}
    withdrawn=set(snapshot["withdrawn"])
    def readable(id_):
        s=sources.get(id_)
        if s is None or id_ in withdrawn:
            return False
        metadata={"tenant":s["tenant"],"owner":s["owner"],"visibility":"owner-private" if s["owner"] else "tenant-public",
                  "effective_from":s["effective_from"],"effective_to":s["effective_to"]}
        return can_read_document(principal,metadata,day)
    result=set()
    for chunk in evidence:
        id_=chunk["chunk_id"]
        if id_ in sources:
            if readable(id_) and chunk["text"]==sources[id_]["text"]:
                result.add(id_)
            continue
        c=claims.get(id_)
        if c is None or not snapshot["reviews"].get(id_,{}).get("accepted"):
            continue
        valid=True
        for ref in c["references"]:
            s=sources.get(ref["source_id"])
            if s is None or not readable(ref["source_id"]):
                valid=False
                break
            start,end=ref["span"]
            if s["version"]!=ref["version"] or not 0<=start<end<=len(s["text"]) or s["text"][start:end]!=ref["quote"] or digest(s["text"])!=ref["source_sha256"]:
                valid=False
                break
        provenance="；".join(f"{r['source_id']}/{r['version']} span={tuple(r['span'])}" for r in c["references"])
        if valid and chunk["text"]==c["text"]+"\n依据："+provenance:
            result.update(r["source_id"] for r in c["references"])
    return result


def required_evidence(intent,evidence,snapshot,principal,day):
    if intent not in REQUIRED:
        raise ValueError("Unsupported trusted teaching intent")
    available=source_ids(evidence,snapshot,principal,day)
    if not available & REQUIRED[intent]:
        return {"allowed":False,"route":"required_evidence_missing","source_ids":sorted(available),
                "result":{"status":"refuse","answer":"当前授权且有效的证据不足，无法核查这个问题的具体依据。","citations":[]}}
    return {"allowed":True,"route":"required_source_present","source_ids":sorted(available)}
