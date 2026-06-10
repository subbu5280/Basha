"""Backend tests for Roshan Dum Biryani API."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://cloud-kitchen-hub-60.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------------- Root ----------------
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"


# ---------------- Menu ----------------
def test_menu_returns_three_items(session):
    r = session.get(f"{API}/menu")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) == 3
    ids = {i["id"] for i in items}
    assert ids == {"chicken-dum-biryani", "mutton-dum-biryani", "veg-dum-biryani"}
    for it in items:
        for k in ["name_en", "name_te", "price_per_plate", "min_plates"]:
            assert k in it, f"missing {k}"
        assert it["min_plates"] == 5
        # Telugu present
        assert any(ord(c) > 2000 for c in it["name_te"]), "Telugu chars expected"


# ---------------- Orders ----------------
ORDER_PAYLOAD = {
    "customer_name": "TEST_Ravi Reddy",
    "phone": "9876543210",
    "plates": 10,
    "delivery_date": "2026-02-15",
    "delivery_time": "19:30",
    "address": "TEST_ Plot 12, Lakkireddipalli, Hyderabad",
    "item": "Hyderabad Chicken Dum Biryani",
    "notes": "TEST_ less spicy",
}


@pytest.fixture(scope="module")
def created_order(session):
    r = session.post(f"{API}/orders", json=ORDER_PAYLOAD)
    assert r.status_code == 200, r.text
    return r.json()


def test_create_order_success(created_order):
    o = created_order
    assert o["customer_name"] == ORDER_PAYLOAD["customer_name"]
    assert o["plates"] == 10
    assert o["status"] == "new"
    assert "id" in o
    assert "created_at" in o


def test_create_order_rejects_low_plates(session):
    payload = dict(ORDER_PAYLOAD, plates=4, customer_name="TEST_low")
    r = session.post(f"{API}/orders", json=payload)
    assert r.status_code == 422


def test_list_orders_includes_created(session, created_order):
    r = session.get(f"{API}/orders")
    assert r.status_code == 200
    orders = r.json()
    assert isinstance(orders, list)
    assert any(o["id"] == created_order["id"] for o in orders)
    # Verify sorted desc by created_at
    times = [o["created_at"] for o in orders]
    assert times == sorted(times, reverse=True)


def test_patch_status_transitions(session, created_order):
    oid = created_order["id"]
    for status in ["contacted", "confirmed", "completed"]:
        r = session.patch(f"{API}/orders/{oid}", json={"status": status})
        assert r.status_code == 200, r.text
        assert r.json()["status"] == status
    # Verify persisted
    r = session.get(f"{API}/orders")
    found = next((o for o in r.json() if o["id"] == oid), None)
    assert found and found["status"] == "completed"


def test_patch_status_404(session):
    r = session.patch(f"{API}/orders/nonexistent-id-xyz", json={"status": "confirmed"})
    assert r.status_code == 404


# ---------------- Stats ----------------
def test_stats(session):
    r = session.get(f"{API}/stats")
    assert r.status_code == 200
    data = r.json()
    for k in ["total_orders", "new_orders", "completed_orders", "total_plates"]:
        assert k in data
        assert isinstance(data[k], int)
    assert data["total_orders"] >= 1
    assert data["completed_orders"] >= 1
