import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "scripts/agent_pipeline.py"
RECORD = """## Request pipeline

### REQ-001 — Example
- Status: ready
- Owner: worker
- Requirements: Build the example.
- Acceptance: Test the example.
- Evidence: Pending

## Maintenance
"""


class AgentPipelineTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "agents").mkdir()
        (self.root / "AGENTS.md").write_text("Project rules")
        (self.root / "agents/orchestrator.md").write_text("Worker rules")
        (self.root / "todo.md").write_text(RECORD)

    def run_gate(self, command):
        return subprocess.run(
            [sys.executable, str(SCRIPT), command, "--root", str(self.root),
             "--task", "REQ-001", "--agent", "worker"],
            capture_output=True, text=True, check=False,
        )

    def test_acknowledgment_and_stale_brief(self):
        self.assertNotEqual(self.run_gate("check").returncode, 0)
        self.assertNotEqual(self.run_gate("ack").returncode, 0)
        self.assertEqual(self.run_gate("brief").returncode, 0)
        self.assertEqual(self.run_gate("ack").returncode, 0)
        self.assertEqual(self.run_gate("check").returncode, 0)
        (self.root / "AGENTS.md").write_text("Changed rules")
        self.assertNotEqual(self.run_gate("check").returncode, 0)
        self.run_gate("brief")
        self.run_gate("ack")
        (self.root / "todo.md").write_text(RECORD.replace("Build the example.", "Build another example."))
        self.assertNotEqual(self.run_gate("check").returncode, 0)

    def test_invalid_and_blocked_records(self):
        (self.root / "todo.md").write_text(RECORD.replace("- Acceptance: Test the example.\n", ""))
        self.assertNotEqual(self.run_gate("validate").returncode, 0)
        (self.root / "todo.md").write_text(RECORD.replace("Status: ready", "Status: verified"))
        self.assertNotEqual(self.run_gate("validate").returncode, 0)
        (self.root / "todo.md").write_text(RECORD.replace("Status: ready", "Status: blocked"))
        self.assertNotEqual(self.run_gate("brief").returncode, 0)


if __name__ == "__main__":
    unittest.main()
