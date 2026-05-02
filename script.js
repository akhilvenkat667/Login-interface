const API_URL = 'http://localhost:3000';

function showMessage(elementId, msg, isError = false) {
    const el = document.getElementById(elementId);
    if(el) {
        el.textContent = msg;
        el.className = 'message-text ' + (isError ? 'text-error' : 'text-success');
    }
}

async function sendOTP() {
    const mobile = document.getElementById('mobile').value;
    if(!mobile) {
        showMessage('message', 'Please enter a mobile number or email', true);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/send-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile })
        });
        const data = await response.json();
        showMessage('message', `OTP Sent Successfully (Check Backend Console or Use: ${data.otp})`);
    } catch (err) {
        showMessage('message', 'Failed to connect to server', true);
    }
}

async function verifyOTP() {
    const mobile = document.getElementById('mobile').value;
    const otp = document.getElementById('otp').value;

    if(!mobile || !otp) {
        showMessage('message', 'Please enter both mobile and OTP', true);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/verify-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mobile, otp })
        });
        const data = await response.json();
        
        if(data.success) {
            showMessage('message', 'OTP Verified! Redirecting...');
            setTimeout(() => {
                window.location.href = 'register.html';
            }, 1500);
        } else {
            showMessage('message', 'Invalid OTP', true);
        }
    } catch (err) {
        showMessage('message', 'Failed to connect to server', true);
    }
}

async function register() {
    const username = document.getElementById('username').value;
    const userid = document.getElementById('userid').value;
    const password = document.getElementById('password').value;

    if(!username || !userid || !password) {
        showMessage('message', 'Please fill all fields', true);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, userid, password })
        });
        const data = await response.json();
        
        if(data.success) {
            showMessage('message', 'Account Created! Redirecting to login...');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            showMessage('message', data.message || 'Registration failed', true);
        }
    } catch (err) {
        showMessage('message', 'Failed to connect to server', true);
    }
}

async function login() {
    const username = document.getElementById('loginUser').value;
    const userid = document.getElementById('loginID').value;
    const password = document.getElementById('loginPass').value;

    if(!username || !userid || !password) {
        showMessage('message', 'Please fill all fields', true);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, userid, password })
        });
        const data = await response.json();
        
        if(data.success) {
            showMessage('message', 'Login Successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);
        } else {
            showMessage('message', 'Invalid Credentials', true);
        }
    } catch (err) {
        showMessage('message', 'Failed to connect to server', true);
    }
}

function logout() {
    window.location.href = 'index.html';
}