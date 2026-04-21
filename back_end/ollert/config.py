"""
Config module searches for the environment variables ``SB_URL`` and ``SB_KEY`` in order to connect to Supabase.

.. warning::

  These environment variables must be set prior to running the Ollert Flask app.
"""

import os

# retrieves environment variables
SB_URL = os.getenv("SB_URL")
SB_KEY = os.getenv("SB_KEY")

if SB_URL is None:
  raise RuntimeError("Environment variable 'SB_URL' is uninitialised.")
if SB_KEY is None:
  raise RuntimeError("Environment variable 'SB_KEY' is uninitialised.")

# TODO: remove temp
PROF_TBL_TITLE = "profiles"
ROLE_TBL_TITLE = "roles"
ASSIGN_TBL_TITLE = "assigns"

