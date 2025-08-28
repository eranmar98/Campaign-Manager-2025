/**
 * Validation Utilities for Campaign Manager
 * Handles form validation and user input validation
 */

class ValidationManager {
  constructor() {
    this.rules = {
      username: {
        minLength: 3,
        maxLength: 20,
        pattern: /^[a-zA-Z0-9_]+$/, 
        required: true,
      },
      password: {
        minLength: 6,
        maxLength: 50,
        required: true,
      },
      email: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        required: true,
      },
      url: {
        pattern: /^https?:\/\/.+/,
        required: false,
      },
    };
  }

  /**
   * Validate username
   */
  validateUsername(username) {
    const errors = [];
    const rules = this.rules.username;

    if (!username || username.trim() === "") {
      if (rules.required) {
        errors.push("Username is required");
      }
      return { isValid: !rules.required, errors };
    }

    username = username.trim();

    if (username.length < rules.minLength) {
      errors.push(
        `Username must be at least ${rules.minLength} characters long`
      );
    }

    if (username.length > rules.maxLength) {
      errors.push(`Username must not exceed ${rules.maxLength} characters`);
    }

    if (!rules.pattern.test(username)) {
      errors.push(
        "Username can only contain letters, numbers, and underscores"
      );
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: username,
    };
  }

  /**
   * Validate password
   */
  validatePassword(password) {
    const errors = [];
    const rules = this.rules.password;

    if (!password || password === "") {
      if (rules.required) {
        errors.push("Password is required");
      }
      return { isValid: !rules.required, errors };
    }

    if (password.length < rules.minLength) {
      errors.push(
        `Password must be at least ${rules.minLength} characters long`
      );
    }

    if (password.length > rules.maxLength) {
      errors.push(`Password must not exceed ${rules.maxLength} characters`);
    }

    // Additional password strength checks
    if (!/[a-zA-Z]/.test(password)) {
      errors.push("Password must contain at least one letter");
    }

    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number");
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: password,
    };
  }

  /**
   * Validate email
   */
  validateEmail(email) {
    const errors = [];
    const rules = this.rules.email;

    if (!email || email.trim() === "") {
      if (rules.required) {
        errors.push("Email is required");
      }
      return { isValid: !rules.required, errors };
    }

    email = email.trim().toLowerCase();

    if (!rules.pattern.test(email)) {
      errors.push("Please enter a valid email address");
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: email,
    };
  }

  /**
   * Validate URL
   */
  validateUrl(url) {
    const errors = [];
    const rules = this.rules.url;

    if (!url || url.trim() === "") {
      if (rules.required) {
        errors.push("URL is required");
      }
      return { isValid: !rules.required, errors };
    }

    url = url.trim();

    if (!rules.pattern.test(url)) {
      errors.push(
        "Please enter a valid URL (must start with http:// or https://)"
      );
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: url,
    };
  }

  /**
   * Validate required field
   */
  validateRequired(value, fieldName = "Field") {
    const errors = [];

    if (!value || (typeof value === "string" && value.trim() === "")) {
      errors.push(`${fieldName} is required`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: typeof value === "string" ? value.trim() : value,
    };
  }

  /**
   * Validate text length
   */
  validateLength(
    value,
    minLength = 0,
    maxLength = Infinity,
    fieldName = "Field"
  ) {
    const errors = [];

    if (!value) {
      value = "";
    }

    if (typeof value !== "string") {
      value = String(value);
    }

    if (value.length < minLength) {
      errors.push(`${fieldName} must be at least ${minLength} characters long`);
    }

    if (value.length > maxLength) {
      errors.push(`${fieldName} must not exceed ${maxLength} characters`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: value.trim(),
    };
  }

  /**
   * Validate hex color
   */
  validateHexColor(color, fieldName = "Color") {
    const errors = [];

    if (!color || color.trim() === "") {
      errors.push(`${fieldName} is required`);
      return { isValid: false, errors };
    }

    color = color.trim();

    if (!/^#[0-9A-Fa-f]{6}$/.test(color)) {
      errors.push(`${fieldName} must be a valid hex color (e.g., #FF0000)`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: color.toUpperCase(),
    };
  }

  /**
   * Validate number
   */
  validateNumber(value, min = -Infinity, max = Infinity, fieldName = "Number") {
    const errors = [];

    if (value === null || value === undefined || value === "") {
      errors.push(`${fieldName} is required`);
      return { isValid: false, errors };
    }

    const numValue = Number(value);

    if (isNaN(numValue)) {
      errors.push(`${fieldName} must be a valid number`);
      return { isValid: false, errors };
    }

    if (numValue < min) {
      errors.push(`${fieldName} must be at least ${min}`);
    }

    if (numValue > max) {
      errors.push(`${fieldName} must not exceed ${max}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
      value: numValue,
    };
  }

  /**
   * Validate login form
   */
  validateLoginForm(formData) {
    const usernameValidation = this.validateUsername(formData.username);
    const passwordValidation = this.validateRequired(
      formData.password,
      "Password"
    );

    const errors = [...usernameValidation.errors, ...passwordValidation.errors];

    return {
      isValid: errors.length === 0,
      errors,
      fields: {
        username: usernameValidation,
        password: passwordValidation,
      },
    };
  }

  /**
   * Validate signup form
   */
  validateSignupForm(formData) {
    const usernameValidation = this.validateUsername(formData.username);
    const passwordValidation = this.validatePassword(formData.password);
    const confirmPasswordValidation = this.validateRequired(
      formData.confirmPassword,
      "Confirm Password"
    );

    const errors = [
      ...usernameValidation.errors,
      ...passwordValidation.errors,
      ...confirmPasswordValidation.errors,
    ];

    // Check if passwords match
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      errors.push("Passwords do not match");
    }

    return {
      isValid: errors.length === 0,
      errors,
      fields: {
        username: usernameValidation,
        password: passwordValidation,
        confirmPassword: confirmPasswordValidation,
      },
    };
  }

  /**
   * Sanitize HTML input to prevent XSS
   */
  sanitizeHtml(html) {
    const div = document.createElement("div");
    div.textContent = html;
    return div.innerHTML;
  }

  /**
   * Escape HTML characters
   */
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Show validation errors in the UI
   */
  displayValidationErrors(containerId, errors) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Clear existing errors
    container.innerHTML = "";

    if (errors.length === 0) {
      container.style.display = "none";
      return;
    }

    container.style.display = "block";
    container.className = "alert alert-error";

    if (errors.length === 1) {
      container.textContent = errors[0];
    } else {
      const ul = document.createElement("ul");
      ul.style.margin = "0";
      ul.style.paddingLeft = "20px";

      errors.forEach((error) => {
        const li = document.createElement("li");
        li.textContent = error;
        ul.appendChild(li);
      });

      container.appendChild(ul);
    }
  }

  /**
   * Add error styling to form field
   */
  markFieldAsError(fieldId, hasError = true) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    if (hasError) {
      field.classList.add("error");
    } else {
      field.classList.remove("error");
    }
  }

  /**
   * Clear all form errors
   */
  clearFormErrors(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    // Remove error classes from form controls
    const fields = form.querySelectorAll(".form-control");
    fields.forEach((field) => field.classList.remove("error"));

    // Hide error messages
    const errorContainers = form.querySelectorAll(".alert-error");
    errorContainers.forEach((container) => {
      container.style.display = "none";
    });
  }
}

// Create and export a singleton instance
const validationManager = new ValidationManager();
window.validationManager = validationManager; // Make it globally available
