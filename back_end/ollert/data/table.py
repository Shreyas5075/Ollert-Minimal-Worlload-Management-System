from typing import TypedDict, NamedTuple

from ollert.data import sb_create_client

class Token(TypedDict):
  access_token  : str
  refresh_token : str
  expires_at    : str

class Profile(TypedDict):
  user_id   : str
  email     : str
  full_name : str
  is_active : bool
  is_admin  : bool

class Role(TypedDict):
  role_id     : int
  title       : str
  module_code : str
  description : str
  is_active   : bool
  category    : str
  default_hrs : int

class Assign(TypedDict):
  assign_id     : int
  role_id       : int
  user_id       : str
  due_date      : str
  start_date    : str
  end_date      : str
  status        : str
  allocated_hrs : int

# TODO: keep up to date with tables
type ColValue = str | int | bool
type Record = Profile | Role | Assign

class Filter(NamedTuple):
  col_name  : str
  values : list[ColValue]

def sb_get_records(acc_token : str, table_title : str, filters : list[Filter]) -> list[Record]:
  sb_client = sb_create_client(acc_token)

  # applies filters
  sb_response = sb_client.table(table_title).select("*")
  for col_name, values in filters:
    sb_response = sb_response.in_(col_name, values)
  sb_response = sb_response.execute()

  return sb_response.data

def sb_upsert_records(acc_token : str, table_title : str, records : list[Record]):
  sb_client = sb_create_client(acc_token)
  sb_response = (
    sb_client.table(table_title)
    .upsert(records)
    .execute()
  )

STAT_DEFLT_ACTV = Filter(
  col_name = "is_active",
  values = ["true"]
)

STAT_DEFLT_INACTV = Filter(
  col_name = "is_active",
  values = ["false"]
)

STAT_ASSIGN_ACTV = Filter(
  col_name = "status",
  values = ["Not Started", "In Progress"]
)

STAT_ASSIGN_INACTV = Filter(
  col_name = "status",
  values = ["Cancelled", "Completed"]
)

PERMS_ADMN = Filter(
  col_name = "is_admin",
  values = ["true"]
)

PERMS_NORM = Filter(
  col_name = "is_admin",
  values = ["false"]
)

