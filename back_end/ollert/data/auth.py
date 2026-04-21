"""
Data.Auth module handles Supabase authorisation calls.
"""

from flask import Response

from ollert.config import PROF_TBL_TITLE
from ollert.data import sb_create_client
from ollert.data.table import Token, Profile

def tokenify(sb_response : Response) -> Token:
  session = sb_response.session
  return Token(
    access_token = session.access_token,
    refresh_token = session.refresh_token,
    expires_at = session.expires_at
  )

def sb_login(email : str, password : str) -> dict[str, str]:
  """
  Uses email and password to attempt to login with Supabase.

  :param email: Email of user.
  :param password: Password associated with user.
  :returns:
    - Success: Access and refresh tokens that the user can store.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  sb_client = sb_create_client()

  sb_response = sb_client.auth.sign_in_with_password({
    "email": email,
    "password": password
  })
  return tokenify(sb_response)

def sb_logout(acc_token : str) -> None:
  """
  Uses access token within authorisation header to logout the associated user.

  :param auth_header: Header read from HTTP request containing access token.
  :return:
    - Success: :ref:`stat-success` code.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  sb_client = sb_create_client(acc_token)
  sb_client.auth.sign_out()

def sb_register(email : str, password : str, full_name : str) -> Token:
  """
  Uses email, password and full name to attempt to register with Supabase.

  :param email: Email of user.
  :param password: Password to be set for user.
  :param full_name: All names of user that they wish be stored.
  :returns:
    - Success: Access and refresh tokens that the user can store.
    - Failure: :ref:`stat-bad-auth` error code.
  """
  sb_client = sb_create_client()

  # registers user
  sb_response = sb_client.auth.sign_up({
    "email": email,
    "password": password
  })
  tokens = tokenify(sb_response)

  # creates profile in table
  profile = Profile(
    user_id   = sb_response.user.id,
    email     = sb_response.user.email,
    full_name = full_name,
    is_active = True,
    is_admin  = False
  )

  sb_response = (
    sb_client.table(PROF_TBL_TITLE)
    .insert(profile)
    .execute()
  )

  return tokens

def sb_refresh(ref_token : str):
  sb_client = sb_create_client()
  sb_response = sb_client.auth.refresh_session(ref_token)

  return tokenify(sb_response)

