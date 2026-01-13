// js/views/signup.js

// --- HTML Generators ---

function signup() {
    // Calling home(false) ensures the hero image section is hidden
    const baseHTML = home(false); 
    const signupContent = `
        <section class="auth-hero">
            <div class="auth-container">
                <h2>Sign Up</h2>
                <p>Please fill up to continue</p>
                <div class="auth-form">
                    <input type="email" id="reg-email" placeholder="Email Address" required>
                    <input type="password" id="reg-pass" placeholder="Create Password" required>
                    <button class="view-btn" id="signup-btn">Create Account</button>
                </div>
                <p class="auth-footer">Already have an account? <a href="#login">Log in</a></p>
            </div>
        </section>
    `;
    return baseHTML.replace('<footer>', signupContent + '<footer>');
}

function login() {
    // Calling home(false) ensures the hero image section is hidden
    const baseHTML = home(false); 
    const loginContent = `
        <section class="auth-hero">
            <div class="auth-container">
                <h2>Login</h2>
                <p>Please enter your details to continue</p>
                <div class="auth-form">
                    <input type="email" id="login-email" placeholder="Email Address" required>
                    <input type="password" id="login-pass" placeholder="Password" required>
                    <button class="view-btn" id="login-btn">Log In</button>
                </div>
                <p class="auth-footer">New to Travelsu? <a href="#signup">Sign up for free</a></p>
            </div>
        </section>
    `;
    return baseHTML.replace('<footer>', loginContent + '<footer>');
}

// --- Initialization Logic (Event Listeners) ---
// Note: Keep your existing initSignup, initLogin, and handleLogout functions exactly as they were!

function initSignup() {
    const btn = document.getElementById('signup-btn');
    if (!btn) return;
    btn.onclick = () => {
        const email = document.getElementById('reg-email').value;
        const pass = document.getElementById('reg-pass').value;
        if (!email || !pass) return alert("Please fill in all fields.");
        const users = JSON.parse(localStorage.getItem('travelsu_users') || '[]');
        if (users.find(u => u.email === email)) return alert("Email already registered!");
        users.push({ email, pass });
        localStorage.setItem('travelsu_users', JSON.stringify(users));
        alert("Account created! Redirecting to login...");
        window.location.hash = '#login';
    };
}

function initLogin() {
    const btn = document.getElementById('login-btn');
    if (!btn) return;
    btn.onclick = () => {
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-pass').value;
        const users = JSON.parse(localStorage.getItem('travelsu_users') || '[]');
        const user = users.find(u => u.email === email && u.pass === pass);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.hash = '#home';
            window.location.reload();
        } else {
            alert("Invalid email or password.");
        }
    };
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.hash = '#login';
    window.location.reload();
}