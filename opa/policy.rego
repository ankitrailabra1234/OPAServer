package authz

default allow = false

allow if {
  input.role == "admin"
}

allow if {
  input.role == "partner"
  input.action == "view_marketplace"
}

allow if {
  input.role == "partner"
  input.action == "view_cosell"
}

allow if {
  input.role == "user"
  input.action == "view_marketplace"
}