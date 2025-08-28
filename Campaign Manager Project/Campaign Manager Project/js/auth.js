/**
 * Authentication Management for Campaign Manager
 * Handles login, signup, and authentication state
 */

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  /**
   * Initialize authentication manager
   */
  init() {
    // Check if user is already logged in
    this.currentUser = storageManager.getCurrentUser();

    // Redirect to dashboard if already logged in and on login page
    if (this.currentUser && window.location.pathname.includes("index.html")) {
      this.redirectToDashboard();
    }

    // Redirect to login if not logged in and not on login page
    if (
      !this.currentUser &&
      !window.location.pathname.includes("index.html") &&
      window.location.pathname !== "/"
    ) {
      this.redirectToLogin();
    }
  }

  /**
   * Login user
   */
  async login(username, password) {
    try {
      // Validate input
      const validation = validationManager.validateLoginForm({
        username,
        password,
      });

      if (!validation.isValid) {
        return {
          success: false,
          errors: validation.errors,
        };
      }

      // Validate credentials
      const user = storageManager.validateUser(username, password);

      if (!user) {
        return {
          success: false,
          errors: ["Invalid username or password"],
        };
      }

      // Store current user
      this.currentUser = {
        id: user.id,
        username: user.username,
        loginTime: new Date().toISOString(),
      };

      if (storageManager.setCurrentUser(this.currentUser)) {
        return {
          success: true,
          user: this.currentUser,
          message: "Login successful",
        };
      } else {
        return {
          success: false,
          errors: ["Failed to save login session"],
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        errors: ["An unexpected error occurred during login"],
      };
    }
  }

  /**
   * Sign up new user
   */
  async signup(username, password, confirmPassword) {
    try {
      // Validate input
      const validation = validationManager.validateSignupForm({
        username,
        password,
        confirmPassword,
      });

      if (!validation.isValid) {
        return {
          success: false,
          errors: validation.errors,
        };
      }

      // Create user
      const result = storageManager.addUser({ username, password });

      return result;
    } catch (error) {
      console.error("Signup error:", error);
      return {
        success: false,
        errors: ["An unexpected error occurred during signup"],
      };
    }
  }

  /**
   * Logout user
   */
  logout() {
    try {
      this.currentUser = null;
      storageManager.logout();
      this.redirectToLogin();
      return { success: true, message: "Logged out successfully" };
    } catch (error) {
      console.error("Logout error:", error);
      return { success: false, errors: ["Failed to logout"] };
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return this.currentUser !== null;
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    return this.currentUser;
  }

  /**
   * Require authentication (redirect to login if not authenticated)
   */
  requireAuth() {
    if (!this.isAuthenticated()) {
      this.redirectToLogin();
      return false;
    }
    return true;
  }

  /**
   * Redirect to login page
   */
  redirectToLogin() {
    if (
      !window.location.pathname.includes("index.html") &&
      window.location.pathname !== "/"
    ) {
      window.location.href = "index.html";
    }
  }

  /**
   * Redirect to dashboard
   */
  redirectToDashboard() {
    if (
      window.location.pathname.includes("index.html") ||
      window.location.pathname === "/"
    ) {
      window.location.href = "dashboard.html";
    }
  }

  /**
   * Update user profile
   */
  updateProfile(updates) {
    if (!this.isAuthenticated()) {
      return { success: false, errors: ["User not authenticated"] };
    }

    try {
      // Update current user object
      this.currentUser = { ...this.currentUser, ...updates };

      // Save to storage
      if (storageManager.setCurrentUser(this.currentUser)) {
        return { success: true, user: this.currentUser };
      } else {
        return { success: false, errors: ["Failed to update profile"] };
      }
    } catch (error) {
      console.error("Profile update error:", error);
      return { success: false, errors: ["An unexpected error occurred"] };
    }
  }

  /**
   * Change password
   */
  changePassword(currentPassword, newPassword, confirmPassword) {
    if (!this.isAuthenticated()) {
      return { success: false, errors: ["User not authenticated"] };
    }

    try {
      // Validate current password
      const user = storageManager.validateUser(
        this.currentUser.username,
        currentPassword
      );
      if (!user) {
        return { success: false, errors: ["Current password is incorrect"] };
      }

      // Validate new password
      const validation = validationManager.validateSignupForm({
        username: this.currentUser.username,
        password: newPassword,
        confirmPassword: confirmPassword,
      });

      if (!validation.isValid) {
        return { success: false, errors: validation.errors };
      }

      // Update password in storage
      const users = storageManager.getUsers();
      const userIndex = users.findIndex((u) => u.id === this.currentUser.id);

      if (userIndex >= 0) {
        users[userIndex].password = newPassword;
        users[userIndex].updatedAt = new Date().toISOString();

        if (storageManager.saveUsers(users)) {
          return { success: true, message: "Password changed successfully" };
        } else {
          return { success: false, errors: ["Failed to save new password"] };
        }
      } else {
        return { success: false, errors: ["User not found"] };
      }
    } catch (error) {
      console.error("Password change error:", error);
      return { success: false, errors: ["An unexpected error occurred"] };
    }
  }

  /**
   * Initialize login form handlers
   */
  initLoginForm() {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const toggleSignup = document.getElementById("toggleSignup");
    const toggleLogin = document.getElementById("toggleLogin");

    if (loginForm) {
      loginForm.addEventListener("submit", this.handleLoginSubmit.bind(this));
    }

    if (signupForm) {
      signupForm.addEventListener("submit", this.handleSignupSubmit.bind(this));
    }

    if (toggleSignup) {
      toggleSignup.addEventListener("click", this.showSignupForm.bind(this));
    }

    if (toggleLogin) {
      toggleLogin.addEventListener("click", this.showLoginForm.bind(this));
    }

    // Show login form by default
    this.showLoginForm();
  }

  /**
   * Handle login form submission
   */
  async handleLoginSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const username = formData.get("username");
    const password = formData.get("password");

    // Clear previous errors
    validationManager.clearFormErrors("loginForm");

    // Show loading state
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = "Logging in...";
    submitButton.disabled = true;

    try {
      const result = await this.login(username, password);

      if (result.success) {
        // Show success message briefly then redirect
        validationManager.displayValidationErrors("loginErrors", []);
        const successDiv = document.createElement("div");
        successDiv.className = "alert alert-success";
        successDiv.textContent = result.message;
        document
          .getElementById("loginErrors")
          .parentNode.insertBefore(
            successDiv,
            document.getElementById("loginErrors")
          );

        setTimeout(() => {
          this.redirectToDashboard();
        }, 1000);
      } else {
        validationManager.displayValidationErrors("loginErrors", result.errors);
      }
    } catch (error) {
      validationManager.displayValidationErrors("loginErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  /**
   * Handle signup form submission
   */
  async handleSignupSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const username = formData.get("username");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    // Clear previous errors
    validationManager.clearFormErrors("signupForm");

    // Show loading state
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = "Creating Account...";
    submitButton.disabled = true;

    try {
      const result = await this.signup(username, password, confirmPassword);

      if (result.success) {
        // Show success message and switch to login
        validationManager.displayValidationErrors("signupErrors", []);
        const successDiv = document.createElement("div");
        successDiv.className = "alert alert-success";
        successDiv.textContent =
          result.message + ". Please login with your new account.";
        document
          .getElementById("signupErrors")
          .parentNode.insertBefore(
            successDiv,
            document.getElementById("signupErrors")
          );

        setTimeout(() => {
          this.showLoginForm();
        }, 2000);
      } else {
        validationManager.displayValidationErrors(
          "signupErrors",
          result.errors
        );
      }
    } catch (error) {
      validationManager.displayValidationErrors("signupErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button state
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  /**
   * Show login form
   */
  showLoginForm() {
    const loginContainer = document.getElementById("loginContainer");
    const signupContainer = document.getElementById("signupContainer");

    if (loginContainer && signupContainer) {
      loginContainer.style.display = "block";
      signupContainer.style.display = "none";

      // Clear forms
      validationManager.clearFormErrors("loginForm");
      validationManager.clearFormErrors("signupForm");
    }
  }

  /**
   * Show signup form
   */
  showSignupForm() {
    const loginContainer = document.getElementById("loginContainer");
    const signupContainer = document.getElementById("signupContainer");

    if (loginContainer && signupContainer) {
      loginContainer.style.display = "none";
      signupContainer.style.display = "block";

      // Clear forms
      validationManager.clearFormErrors("loginForm");
      validationManager.clearFormErrors("signupForm");
    }
  }
}

// Create and export a singleton instance
const authManager = new AuthManager();
window.authManager = authManager; // Make it globally available
