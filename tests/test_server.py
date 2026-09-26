import importlib.util
import json
import sqlite3
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location(
    "tokenvolt_server", ROOT / "deploy" / "tokenvolt_server.py"
)
SERVER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(SERVER)


class SiteTests(unittest.TestCase):
    def setUp(self):
        self.tempdir = tempfile.TemporaryDirectory()
        self.database = Path(self.tempdir.name) / "data" / "leads.sqlite3"
        SERVER.initialize_database(str(self.database))
        self.httpd = SERVER.ThreadedHTTPServer(("127.0.0.1", 0), SERVER.TokenVoltHandler)
        self.httpd.database_path = str(self.database)
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.httpd.server_port}"

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=2)
        self.tempdir.cleanup()

    def request(self, path, payload=None):
        data = None if payload is None else json.dumps(payload).encode()
        request = urllib.request.Request(
            self.base_url + path,
            data=data,
            headers={"Content-Type": "application/json"} if data else {},
        )
        try:
            return urllib.request.urlopen(request, timeout=2)
        except urllib.error.HTTPError as error:
            return error

    def test_health_checks_storage(self):
        response = self.request("/api/health")
        self.assertEqual(response.status, 200)
        self.assertEqual(json.load(response), {"ok": True, "storage": "ready"})

    def test_lead_is_persisted(self):
        response = self.request(
            "/api/leads",
            {
                "name": "测试用户",
                "company": "TokenVolt",
                "phone": "13800000000",
                "email": "test@example.com",
                "message": "模型 API",
                "consent": "on",
            },
        )
        self.assertEqual(response.status, 201)
        with sqlite3.connect(self.database) as connection:
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM leads").fetchone()[0], 1)

    def test_invalid_lead_is_rejected(self):
        response = self.request(
            "/api/leads",
            {
                "name": "测试用户",
                "company": "TokenVolt",
                "phone": "not-a-phone",
                "email": "test@example.com",
                "consent": True,
            },
        )
        self.assertEqual(response.status, 400)

    def test_login_targets_ack_portal(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="https://ack.tokenvolt.net/"', html)


if __name__ == "__main__":
    unittest.main()
