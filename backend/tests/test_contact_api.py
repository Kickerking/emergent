"""Backend API tests for /api/contact endpoints."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://maldives-leader.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_api_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"


# ---------- POST /api/contact - valid ----------
class TestContactCreateValid:
    valid_payload = {
        "name": "TEST_Reviewer",
        "email": "TEST_reviewer@example.com",
        "organization": "TEST Org",
        "phone": "+9601234567",
        "inquiry_type": "business",
        "subject": "TEST Inquiry Subject",
        "message": "This is a TEST contact submission message used for backend validation.",
    }

    def test_create_contact_returns_201(self, session):
        r = session.post(f"{API}/contact", json=self.valid_payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data and isinstance(data["created_at"], str)
        assert data["name"] == self.valid_payload["name"]
        assert data["email"] == self.valid_payload["email"]
        assert data["inquiry_type"] == "business"
        assert data["subject"] == self.valid_payload["subject"]
        assert data["message"] == self.valid_payload["message"]
        # store id for later assertions
        pytest.created_id = data["id"]

    def test_create_contact_minimal(self, session):
        # No optional fields, default inquiry_type
        payload = {
            "name": "TEST_Min",
            "email": "TEST_min@example.com",
            "subject": "Hello there",
            "message": "Minimum length OK!",
            "inquiry_type": "general",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 201, r.text
        d = r.json()
        assert d["inquiry_type"] == "general"
        assert d.get("organization") in (None, "")
        assert d.get("phone") in (None, "")


# ---------- POST /api/contact - invalid ----------
class TestContactCreateInvalid:
    def test_bad_email(self, session):
        payload = {
            "name": "TEST_BadEmail",
            "email": "not-an-email",
            "subject": "Subj",
            "message": "Long enough message here",
            "inquiry_type": "general",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_short_message(self, session):
        payload = {
            "name": "TEST_ShortMsg",
            "email": "TEST_short@example.com",
            "subject": "Subj",
            "message": "short",
            "inquiry_type": "general",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_missing_required(self, session):
        # Missing message + subject
        payload = {
            "name": "TEST_Missing",
            "email": "TEST_missing@example.com",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_invalid_inquiry_type(self, session):
        payload = {
            "name": "TEST_BadType",
            "email": "TEST_bad@example.com",
            "subject": "Subj",
            "message": "This message is long enough.",
            "inquiry_type": "spam",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_short_name(self, session):
        payload = {
            "name": "A",
            "email": "TEST_a@example.com",
            "subject": "Subj",
            "message": "This message is long enough.",
            "inquiry_type": "general",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422


# ---------- GET /api/contact ----------
class TestContactList:
    def test_list_contains_created_and_sorted(self, session):
        r = session.get(f"{API}/contact")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        assert len(items) >= 2
        # Must contain previously created id (if test ordering kept it)
        if hasattr(pytest, "created_id"):
            ids = [it["id"] for it in items]
            assert pytest.created_id in ids
        # Verify sorted desc by created_at
        timestamps = [it["created_at"] for it in items]
        assert timestamps == sorted(timestamps, reverse=True)
        # _id should not leak from mongo
        for it in items:
            assert "_id" not in it


# ---------- Press kit static file ----------
def test_press_kit_download(session):
    r = session.get(f"{BASE_URL}/press-kit/abdulla-jabir-press-kit.txt")
    assert r.status_code == 200
    assert len(r.text) > 50
