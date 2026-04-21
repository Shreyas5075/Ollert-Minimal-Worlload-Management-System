from flask import Blueprint

from ollert.config import ROLE_TBL_TITLE
from ollert.route.admin import require_admin
from ollert.data.table import (
  Role,
  Filter,
  sb_get_records,
  STAT_DEFLT_ACTV,
  STAT_DEFLT_INACTV
)
from ollert.route.request import (
  parse_request,
  parse_queries,
  is_query_true
)

bp_role = Blueprint("role", __name__)

@bp_role.route("", methods=["GET"])
@require_admin
def get_all_roles() -> list[Role]:
  acc_token, = parse_request()
  # filters
  filters = []
  active, = parse_queries("active")
  filters = [STAT_DEFLT_ACTV if is_query_true(active) else STAT_DEFLT_INACTV] if active else []

  roles = sb_get_records(acc_token, ROLE_TBL_TITLE, filters)
  return roles

@bp_role.route("/<role_id>", methods=["GET"])
def get_role(role_id : int) -> list[Role]:
  acc_token, = parse_request()
  # filters
  filters = [Filter(
    col_name = "role_id",
    values = [role_id]
  )]

  role = sb_get_records(acc_token, ROLE_TBL_TITLE, filters)
  return role

