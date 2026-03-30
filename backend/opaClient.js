const axios = require("axios");

async function checkAccess(user, action) {
  const res = await axios.post("http://opa:8181/v1/data/authz/allow", {
    input: {
      role: user.role,
      action: action
    }
  });

  return res.data.result;
}

module.exports = { checkAccess };