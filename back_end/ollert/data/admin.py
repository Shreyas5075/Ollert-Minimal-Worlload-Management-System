from functools import wraps

from ollert.config import PROF_TBL_TITLE
from ollert.data import sb_create_client, sb_me_get_user_id
from ollert.data.error import MissPermsErr

def sb_user_is_admin(acc_token : str, user_id : str) -> bool:
  sb_client = sb_create_client(acc_token)

  sb_response = (
    sb_client.table(PROF_TBL_TITLE)
    .select("is_admin")
    .eq("user_id", user_id)
    .execute()
  )
  return sb_response.data[0].get("is_admin")

def sb_me_is_admin(acc_token : str) -> bool:
  user_id = sb_me_get_user_id(acc_token)  
  is_admin = sb_user_is_admin(acc_token, user_id)
  return is_admin

