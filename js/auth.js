
function login(username, password) {

    const accounts = {
        admin: {
            password: "admin123",
            role: "admin"
        },

        staff: {
            password: "staff123",
            role: "staff"
        },

        customer: {
            password: "customer123",
            role: "customer"
        }
    };

    const account = accounts[username];

    if (!account || account.password !== password) {
        return null;
    }

    const session = {
        username: username,
        role: account.role
    };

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

    } catch (error) {
        sessionStorage.removeItem("session");
    }

    return null;
}


function requireRole(role) {

    const session = getSession();

    if (!session) {
        window.location.href = "../index.html";
        return;
    }

    if (session.role !== role) {

        const dashboards = {
            admin: "admin-dashboard.html",
            staff: "staff-dashboard.html",
            customer: "customer-dashboard.html"
        };

        window.location.href = dashboards[session.role];
    }
}


function logout() {

    sessionStorage.removeItem("session");

    window.location.href = "../index.html";
}
