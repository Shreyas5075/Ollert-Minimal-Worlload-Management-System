"""
Data package contains Supabase calls, allowing for the front end to access database entries.
"""

from supabase import Client, create_client

from ollert.config import SB_URL, SB_KEY

def sb_create_client(acc_token="") -> Client:
  """
  Creates a Supabase connection. Optionally an authorisation header can be supplied to connect as an already authenticated user.

  :param auth_header: Contains an access token used for authenticating requests.
  :returns:
    - Success: A Supabase client/connection used for performing Supabase requests.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  sb_client = create_client(SB_URL, SB_KEY)

  # authenticates user through jwt
  if acc_token:
    sb_client.postgrest.auth(acc_token)

  return sb_client

def sb_me_get_user_id(acc_token : str) -> str:
  sb_client = sb_create_client()
  return sb_client.auth.get_user(jwt=acc_token).user.id

