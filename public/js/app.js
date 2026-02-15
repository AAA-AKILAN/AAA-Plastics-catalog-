// Base API URL
const API_URL = '/api';

// Check Auth Status
async function checkAuth() {
    try {
        const response = await fetch(`${API_URL}/auth/check`);
        const data = await response.json();
        return data.authenticated;
    } catch (err) {
        console.error('Auth check failed', err);
        return false;
    }
}

// Redirect if not authenticated (for admin pages)
async function requireAuth() {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
        window.location.href = '/admin/login.html';
    }
}

// Redirect if authenticated (for login page)
async function redirectIfAuth() {
    const isAuthenticated = await checkAuth();
    if (isAuthenticated) {
        window.location.href = '/admin/dashboard.html';
    }
}

// Logout function
async function logout() {
    try {
        await fetch(`${API_URL}/auth/logout`, { method: 'POST' });
        window.location.href = '/admin/login.html';
    } catch (err) {
        console.error('Logout failed', err);
    }
}

// Fetch helper
async function fetchJSON(url, options = {}) {
    const res = await fetch(url, options);
    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
    }
    return await res.json();
}
