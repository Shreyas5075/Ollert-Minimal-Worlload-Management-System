from ollert_test import config, make_request

def assign(assign_id : int, role_id : int, user_id : str, due_date : str, start_date : str, end_date : str, status : str, allocated_hrs : int):
  if not config.ACCESS_TOKEN:
    print("No valid access token stored. Try logging in or registering first.")
    return

  response = make_request(
    "POST",
    "assign/", {
      "headers": {
        "Authorization": f"Bearer {config.ACCESS_TOKEN}"
      },
      "json": {
        "assign_id": assign_id,
        "role_id": role_id,
        "user_id": user_id,
        "due_date": due_date,
        "start_date": start_date,
        "end_date": end_date,
        "status": status,
        "allocated_hrs": allocated_hrs
      }
    }
  )

def update_prof(user_id : str, is_active : bool, is_admin : bool):
  if not config.ACCESS_TOKEN:
    print("No valid access token stored. Try logging in or registering first.")
    return

  response = make_request(
    "PATCH",
    f"profile/{user_id}", {
      "headers": {
        "Authorization": f"Bearer {config.ACCESS_TOKEN}"
      },
      "json": {
        "is_active": is_active,
        "is_admin": is_admin
      }
    }
  )

