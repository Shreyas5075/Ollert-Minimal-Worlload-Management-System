# A web-based minimal workload managment system.
Please find the official documentation hosted at my [GitHub Pages](https://tomaustindev.github.io/ollert/).

# Dev Notes

TODO: implement is_active

## Data Structs
- Role = {ID, activity_category, name, users}
- User = {ID, name, list_of_roles (past and current)}

## Database Endpoints
- CreateRole(ID, activity_category, name, users (optional)) -> (API request to DB)
- GetRole(ID or name) -> Role
- AssignRole(User, Role) -> (API request to DB)
- DeleteRole(Role) -> (API request to DB)
  - Important that the role is only removed from current users and history is preserved.

- CreateUser(ID, name, roles (optional))
- GetUser(ID or name) -> User
- DeleteUser(User) -> (API request to DB)

## Saad's Notes
- Whats happening:
- We have an endpoint caled /auth/me
- When front end logs in a user, they can get a session from the response, in the session, there is an auth token.
- We can use that auth token we can get a user id, this user id links to a table we have called profiile
- Then we can retrieve information on the user from the profile table

