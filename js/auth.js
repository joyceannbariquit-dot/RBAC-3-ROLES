
function login(username, password) {
  let role;

  if (username === "admin" && password === "admin123") {
    role = "admin";
  } else if (username === "staff" && password === "staff123") {
    role = "staff";
  } else if (username === "customer" && password === "customer123") {
    role = "customer";
  } else {
    return null;
  }

  const session = { username: username, role: role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);

    if (
      session &&
      ["admin", "staff", "customer"].includes(session.role)
    ) {
      return session;
    }
  } catch {
    
  }

  return null;
}

function requireRole(role) {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    const dashboards = {
      admin: "admin-dashboard.html",
      staff: "staff-dashboard.html",
      customer: "customer-dashboard.html"
    };

    window.location.href =
      dashboards[session.role] || "../index.html";
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
