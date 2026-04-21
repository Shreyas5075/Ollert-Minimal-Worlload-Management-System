import signal
import sys
# ollert test
from ollert_test import __project_name__, __version__
from ollert_test.auth import login, logout, register, refresh
from ollert_test.config import print_tokens
from ollert_test.fetch import fetch
from ollert_test.insert import assign, update_prof

def input_call(func, *inputs : str):
  args = [input(f"Enter {i}: ") or None for i in inputs]
  func(*args)

PROF_DETLS = ["user_id", "email", "full_name", "is_active", "is_admin"]
ROLE_DETLS = ["role_id", "category", "title", "module_code", "description", "default_hrs", "is_active"]
ASSIGN_DETLS = ["assign_id", "role_id", "user_id", "due_date", "start_date", "end_date", "status", "allocated_hrs"]

TEST_CMD = {
  # auth
  "login": lambda : input_call(login, "email", "password"),
  "logout": logout,
  "register": lambda : input_call(register, "email", "password", "full_name"),
  "print tokens": print_tokens,
  "refresh tokens": refresh,
  # profile
  "get all profiles": lambda : input_call(lambda active, admin : fetch("profile", PROF_DETLS, [("active", active), ("admin", admin)]), "active", "admin"),
  "get profile": lambda : input_call(lambda user_id : fetch(f"profile/{user_id}", PROF_DETLS), "user_id"),
  "me get profile": lambda : fetch("profile/me", PROF_DETLS),
  "update profile": lambda : input_call(update_prof, "user_id", "is_active", "is_admin"),
  # role
  "get all roles": lambda : input_call(lambda active : fetch("role", ROLE_DETLS, [("active", active)]), "active"),
  "get role": lambda : input_call(lambda role_id : fetch(f"role/{role_id}", ROLE_DETLS), "role_id"),
  # assign
  "get all assigns": lambda : input_call(lambda active, user_id, role_id : fetch("assign", ASSIGN_DETLS, [("active", active), ("user_id", user_id), ("role_id", role_id)]), "active", "user_id", "role_id"),
  "assign": lambda : input_call(assign, *ASSIGN_DETLS),
  "get assign": lambda : input_call(lambda assign_id : fetch(f"assign/{assign_id}", ASSIGN_DETLS), "assign_id"),
  "me get assigns": lambda : input_call(lambda active : fetch("assign/me", ASSIGN_DETLS, [("active", active)]), "active"),
}
EXIT_CMD = ["quit", "q", "exit"]
HELP_CMD = ["help", "h"]

def help():
  print(f"\nWelcome to '{__project_name__}' version '{__version__}'.")
  print("You may use this CLI to perform tests on the associated flask app, provided it is already running.")
  print(f"If you wish to exit this CLI app at any point, simply press CTRL+C or input '{EXIT_CMD[0]}'.")

  print("\nYou may choose to input any of the following tests: ")
  for T in TEST_CMD:
    print(f"- '{T}'")

  print(f"\nIf you need to see these instructions again simply input '{HELP_CMD[0]}'.")

def entry():
  # define 'ctrl+c' behaviour
  signal.signal(signal.SIGINT, lambda sig, frame: sys.exit(0))
  help()

  cmd = ""
  while (not cmd in EXIT_CMD):
    cmd = input("\n: ")
    # runs specified test
    if cmd in TEST_CMD:
      print()
      TEST_CMD[cmd]()
    elif cmd in HELP_CMD:
      help()
    elif not cmd in EXIT_CMD:
      print("Unrecognised command.")

