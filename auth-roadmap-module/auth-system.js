/**
 * Authentication System Module
 * Handles user authentication (Login/Signup) with email and password
 * Uses browser localStorage for session management (development mode)
 * ISOLATION: Completely self-contained, does NOT interact with existing code
 */

class AuthenticationSystem {
    constructor() {
        this.storagePrefix = "NEXT_STRIDE_AUTH_";
        this.sessionKey = this.storagePrefix + "SESSION";
        this.usersKey = this.storagePrefix + "USERS";
        this.currentUser = null;
        this.initializeStorage();
    }

    /**
     * Initialize localStorage with default demo users
     */
    initializeStorage() {
        // Check if users already exist
        if (!localStorage.getItem(this.usersKey)) {
            const demoUsers = {
                "priya.sharma@iit.ac.in": {
                    email: "priya.sharma@iit.ac.in",
                    passwordHash: this.hashPassword("Priya@123"),
                    name: "Priya Sharma",
                    createdAt: new Date().toISOString(),
                    isVerified: true
                },
                "arjun.singh@iit.ac.in": {
                    email: "arjun.singh@iit.ac.in",
                    passwordHash: this.hashPassword("Arjun@123"),
                    name: "Arjun Singh",
                    createdAt: new Date().toISOString(),
                    isVerified: true
                }
            };
            localStorage.setItem(this.usersKey, JSON.stringify(demoUsers));
        }
    }

    /**
     * Simple password hashing (for demo purposes)
     * In production, use bcrypt or similar
     */
    hashPassword(password) {
        return btoa(password); // Base64 encoding (NOT SECURE - demo only)
    }

    /**
     * Verify password
     */
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate password strength
     * Rules: At least 6 characters, 1 uppercase, 1 lowercase, 1 number
     */
    isValidPassword(password) {
        if (password.length < 6) return false;
        if (!/[A-Z]/.test(password)) return false;
        if (!/[a-z]/.test(password)) return false;
        if (!/[0-9]/.test(password)) return false;
        return true;
    }

    /**
     * Login user with email and password
     */
    login(email, password) {
        // Validate inputs
        if (!email || !password) {
            return {
                success: false,
                message: "Email and password are required",
                code: "MISSING_CREDENTIALS"
            };
        }

        if (!this.isValidEmail(email)) {
            return {
                success: false,
                message: "Invalid email format",
                code: "INVALID_EMAIL"
            };
        }

        // Get users from storage
        const users = JSON.parse(localStorage.getItem(this.usersKey) || "{}");
        const emailLower = email.toLowerCase();

        if (!users[emailLower]) {
            return {
                success: false,
                message: "Email not found. Please sign up first.",
                code: "USER_NOT_FOUND"
            };
        }

        const user = users[emailLower];

        // Verify password
        if (!this.verifyPassword(password, user.passwordHash)) {
            return {
                success: false,
                message: "Incorrect password",
                code: "INVALID_PASSWORD"
            };
        }

        // Create session
        const session = {
            userId: emailLower,
            email: user.email,
            name: user.name,
            loginTime: new Date().toISOString(),
            isLoggedIn: true
        };

        localStorage.setItem(this.sessionKey, JSON.stringify(session));
        this.currentUser = session;

        return {
            success: true,
            message: "Login successful",
            code: "LOGIN_SUCCESS",
            user: {
                email: user.email,
                name: user.name
            }
        };
    }

    /**
     * Signup user with email and password
     */
    signup(email, password, passwordConfirm, name) {
        // Validate inputs
        if (!email || !password || !passwordConfirm || !name) {
            return {
                success: false,
                message: "All fields are required",
                code: "MISSING_FIELDS"
            };
        }

        if (!this.isValidEmail(email)) {
            return {
                success: false,
                message: "Invalid email format",
                code: "INVALID_EMAIL"
            };
        }

        if (!this.isValidPassword(password)) {
            return {
                success: false,
                message: "Password must be at least 6 characters with uppercase, lowercase, and numbers",
                code: "WEAK_PASSWORD"
            };
        }

        if (password !== passwordConfirm) {
            return {
                success: false,
                message: "Passwords do not match",
                code: "PASSWORD_MISMATCH"
            };
        }

        if (name.trim().length < 2) {
            return {
                success: false,
                message: "Name must be at least 2 characters",
                code: "INVALID_NAME"
            };
        }

        // Get users from storage
        const users = JSON.parse(localStorage.getItem(this.usersKey) || "{}");
        const emailLower = email.toLowerCase();

        if (users[emailLower]) {
            return {
                success: false,
                message: "Email already registered. Please login.",
                code: "USER_EXISTS"
            };
        }

        // Create new user
        users[emailLower] = {
            email: emailLower,
            passwordHash: this.hashPassword(password),
            name: name.trim(),
            createdAt: new Date().toISOString(),
            isVerified: false
        };

        localStorage.setItem(this.usersKey, JSON.stringify(users));

        return {
            success: true,
            message: "Signup successful. Please login.",
            code: "SIGNUP_SUCCESS"
        };
    }

    /**
     * Check if user is currently logged in
     */
    isLoggedIn() {
        const session = localStorage.getItem(this.sessionKey);
        return session !== null;
    }

    /**
     * Get current logged-in user
     */
    getCurrentUser() {
        const session = localStorage.getItem(this.sessionKey);
        if (!session) return null;
        return JSON.parse(session);
    }

    /**
     * Logout user
     */
    logout() {
        localStorage.removeItem(this.sessionKey);
        this.currentUser = null;
        return {
            success: true,
            message: "Logged out successfully",
            code: "LOGOUT_SUCCESS"
        };
    }

    /**
     * Get demo credentials for testing
     */
    getDemoCredentials() {
        return [
            {
                email: "priya.sharma@iit.ac.in",
                password: "Priya@123",
                name: "Priya Sharma"
            },
            {
                email: "arjun.singh@iit.ac.in",
                password: "Arjun@123",
                name: "Arjun Singh"
            }
        ];
    }
}

// Export as global singleton
const authSystem = new AuthenticationSystem();
