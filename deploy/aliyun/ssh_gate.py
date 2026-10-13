#!/usr/bin/python3 -I
"""Forced command: the CI key cannot open a shell or forward ports."""
import os
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
from release import parse_command
try:
    sha, digest = parse_command(os.environ.get('SSH_ORIGINAL_COMMAND', ''))
except ValueError:
    sys.exit('Only the fixed deploy operation is allowed')
os.execv('/usr/bin/sudo', ['/usr/bin/sudo', '-n', '/opt/jiuhuashan-map/auto/deploy_server.py', sha, digest])
