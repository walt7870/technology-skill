"""Local teaching sessions and scoped read-only orders, not a login provider."""

from collections import OrderedDict
from dataclasses import dataclass
import hashlib
import math
import re
import secrets
import threading
import time

ID = re.compile(r"[A-Za-z0-9_-]{1,64}\Z")


class AccessDenied(Exception):
    """The public response must not distinguish a missing from a hidden object."""


def validate_id(value):
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise ValueError("Invalid teaching identifier")
    return value


@dataclass(frozen=True)
class Principal:
    tenant: str
    subject: str

    def __post_init__(self):
        validate_id(self.tenant)
        validate_id(self.subject)


class LocalSessions:
    """Only trusted bootstrap/tests issue sessions; no public self-identification API."""

    def __init__(self, clock=time.monotonic, limit=100):
        if isinstance(limit, bool) or not isinstance(limit, int) or limit < 1:
            raise ValueError("Invalid session limit")
        self.clock, self.limit = clock, limit
        self._sessions = OrderedDict()
        self._lock = threading.RLock()

    @staticmethod
    def _key(token):
        if not isinstance(token, str) or not 20 <= len(token) <= 128:
            raise AccessDenied("Unauthenticated")
        return hashlib.sha256(token.encode()).digest()

    def issue_for_local_demo(self, principal, lifetime=300):
        if not isinstance(principal, Principal):
            raise ValueError("Trusted Principal required")
        if isinstance(lifetime, bool) or not isinstance(lifetime, (int, float)) or not math.isfinite(lifetime) or not 0 < lifetime <= 3600:
            raise ValueError("Invalid lifetime")
        token = secrets.token_urlsafe(32)
        with self._lock:
            self._sessions[self._key(token)] = (principal, self.clock()+lifetime)
            while len(self._sessions) > self.limit:
                self._sessions.popitem(last=False)
        return token

    def authenticate(self, token):
        key = self._key(token)
        with self._lock:
            entry = self._sessions.get(key)
            if entry is None or self.clock() >= entry[1]:
                self._sessions.pop(key, None)
                raise AccessDenied("Unauthenticated")
            return entry[0]

    def revoke(self, token):
        with self._lock:
            self._sessions.pop(self._key(token), None)


@dataclass(frozen=True)
class TeachingOrder:
    tenant: str
    owner: str
    order_id: str
    sku: str
    status: str
    received_on: str | None = None
    address: str = ""
    phone: str = ""

    def __post_init__(self):
        for value in [self.tenant, self.owner, self.order_id, self.sku]:
            validate_id(value)
        if self.status not in {"paid", "shipped", "received"}:
            raise ValueError("Invalid teaching order status")
        if self.received_on is not None:
            from datetime import date
            date.fromisoformat(self.received_on)


class ScopedOrderReader:
    """Lookup is scoped before accessing a private record; no mutation tools."""

    def __init__(self, orders):
        self._orders = {}
        self.successful_reads = 0
        for order in orders:
            if not isinstance(order, TeachingOrder):
                raise ValueError("TeachingOrder required")
            key = (order.tenant, order.owner, order.order_id)
            if key in self._orders:
                raise ValueError("Duplicate scoped order")
            self._orders[key] = order
        self._lock = threading.Lock()

    def execute(self, principal, operation, arguments):
        if not isinstance(principal, Principal):
            raise AccessDenied("Unauthenticated")
        if operation != "order_status":
            raise AccessDenied("Unsupported operation")
        if not isinstance(arguments, dict) or set(arguments) != {"order_id"}:
            raise ValueError("Only order_id is accepted")
        order_id = validate_id(arguments["order_id"])
        with self._lock:
            order = self._orders.get((principal.tenant, principal.subject, order_id))
            if order is None:
                raise AccessDenied("Order unavailable")
            self.successful_reads += 1
        return {"order_id": order.order_id, "sku": order.sku, "status": order.status, "received_on": order.received_on}


def can_read_document(principal, metadata, as_of):
    """Deny malformed/missing ACLs; trusted service supplies principal and time."""
    from datetime import date
    if not isinstance(principal, Principal) or not isinstance(metadata, dict):
        return False
    try:
        day = date.fromisoformat(as_of)
        start = date.fromisoformat(metadata["effective_from"])
        end = date.fromisoformat(metadata["effective_to"]) if metadata.get("effective_to") else None
    except (KeyError, TypeError, ValueError):
        return False
    if start > day or end is not None and (day >= end or end <= start):
        return False
    if metadata.get("tenant") != principal.tenant:
        return False
    visibility = metadata.get("visibility")
    if visibility == "tenant-public":
        return metadata.get("owner") is None
    if visibility == "owner-private":
        return metadata.get("owner") == principal.subject
    return False
