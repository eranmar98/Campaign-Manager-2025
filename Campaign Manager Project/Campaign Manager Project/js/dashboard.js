/**
 * Dashboard Management for Campaign Manager
 * Handles dashboard functionality, stats, and campaign management
 */

class DashboardManager {
  constructor() {
    this.currentUser = null;
    this.activities = [];
    this.campaigns = [];
  }

  /**
   * Initialize dashboard
   */
  init() {
    // Get current user
    this.currentUser = authManager.getCurrentUser();
    if (!this.currentUser) {
      authManager.redirectToLogin();
      return;
    }

    // Load data
    this.loadDashboardData();

    // Update UI
    this.updateWelcomeMessage();
    this.updateStatistics();
    this.updateRecentActivity();
    this.updateCampaignsList();

    // Initialize event listeners
    this.initializeEventListeners();

    console.log("Dashboard initialized for user:", this.currentUser.username);
  }

  /**
   * Load all dashboard data
   */
  loadDashboardData() {
    // Load activities from localStorage
    this.activities = storageManager.getItem("dashboard_activities") || [];

    // Load campaigns
    this.campaigns = storageManager.getCampaigns();

    // Clean old activities (keep only last 50)
    if (this.activities.length > 50) {
      this.activities = this.activities.slice(-50);
      storageManager.setItem("dashboard_activities", this.activities);
    }
  }

  /**
   * Update welcome message with user name
   */
  updateWelcomeMessage() {
    const welcomeMessage = document.getElementById("welcomeMessage");
    if (welcomeMessage && this.currentUser) {
      const currentHour = new Date().getHours();
      let greeting = "Welcome back";

      if (currentHour < 12) {
        greeting = "Good morning";
      } else if (currentHour < 17) {
        greeting = "Good afternoon";
      } else {
        greeting = "Good evening";
      }

      welcomeMessage.textContent = `${greeting}, ${this.currentUser.username}!`;
    }
  }

  /**
   * Update statistics cards
   */
  updateStatistics() {
    // Get counts from storage
    const banners = storageManager.getBanners();
    const marketingPages = storageManager.getMarketingPages();
    const landingPages = storageManager.getLandingPages();
    const campaigns = storageManager.getCampaigns();

    // Update DOM elements
    this.updateStatElement("bannersCount", banners.length);
    this.updateStatElement("emailsCount", marketingPages.length);
    this.updateStatElement("landingPagesCount", landingPages.length);
    this.updateStatElement("campaignsCount", campaigns.length);
  }

  /**
   * Update individual stat element with animation
   */
  updateStatElement(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const currentValue = parseInt(element.textContent) || 0;

    if (currentValue !== newValue) {
      // Animate the number change
      this.animateNumber(element, currentValue, newValue, 500);
    }
  }

  /**
   * Animate number changes
   */
  animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;

    const updateNumber = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Use easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + difference * easeOut);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    };

    requestAnimationFrame(updateNumber);
  }

  /**
   * Update recent activity list
   */
  updateRecentActivity() {
    const activityList = document.getElementById("activityList");
    if (!activityList) return;

    if (this.activities.length === 0) {
      activityList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>No recent activity</h3>
          <p>Start creating campaigns to see your activity here</p>
        </div>
      `;
      return;
    }

    // Sort activities by date (newest first)
    const sortedActivities = [...this.activities].sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );

    activityList.innerHTML = sortedActivities
      .slice(0, 10) // Show only last 10 activities
      .map((activity) => this.createActivityHTML(activity))
      .join("");
  }

  /**
   * Create HTML for activity item
   */
  createActivityHTML(activity) {
    const timeAgo = this.getTimeAgo(activity.timestamp);
    const iconMap = {
      banner: "🎨",
      email: "📧",
      landing: "🌐",
      campaign: "🎯",
      login: "👋",
      default: "📝",
    };

    const icon = iconMap[activity.type] || iconMap.default;

    return `
      <div class="activity-item">
        <div class="activity-icon">${icon}</div>
        <div class="activity-content">
          <h4>${activity.title}</h4>
          <p>${activity.description}</p>
        </div>
        <div class="activity-time">${timeAgo}</div>
      </div>
    `;
  }

  /**
   * Get human-readable time ago
   */
  getTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return time.toLocaleDateString();
  }

  /**
   * Add new activity
   */
  addActivity(type, title, description) {
    const activity = {
      id: Date.now(),
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
      userId: this.currentUser.id,
    };

    this.activities.push(activity);

    // Save to storage
    storageManager.setItem("dashboard_activities", this.activities);

    // Update UI
    this.updateRecentActivity();
  }

  /**
   * Clear all activities
   */
  clearActivities() {
    if (
      confirm(
        "Are you sure you want to clear all recent activity? This cannot be undone."
      )
    ) {
      this.activities = [];
      storageManager.setItem("dashboard_activities", this.activities);
      this.updateRecentActivity();

      this.addActivity(
        "default",
        "Activity Cleared",
        "All recent activity has been cleared"
      );
    }
  }

  /**
   * Update campaigns list
   */
  updateCampaignsList() {
    const campaignsList = document.getElementById("campaignsList");
    if (!campaignsList) return;

    if (this.campaigns.length === 0) {
      campaignsList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎯</div>
          <h3>No campaigns yet</h3>
          <p>Create your first campaign to get started</p>
          <button class="btn btn-primary" id="createFirstCampaignBtn">
            Create Campaign
          </button>
        </div>
      `;

      // Re-attach event listener for the new button
      const createFirstBtn = document.getElementById("createFirstCampaignBtn");
      if (createFirstBtn) {
        createFirstBtn.addEventListener("click", () =>
          this.showCreateCampaignModal()
        );
      }
      return;
    }

    // Sort campaigns by date (newest first)
    const sortedCampaigns = [...this.campaigns].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    campaignsList.innerHTML = sortedCampaigns
      .map((campaign) => this.createCampaignHTML(campaign))
      .join("");

    // Attach event listeners for campaign actions
    this.attachCampaignEventListeners();
  }

  /**
   * Create HTML for campaign item
   */
  createCampaignHTML(campaign) {
    const categoryColors = {
      "product-launch": "#007bff",
      "brand-awareness": "#28a745",
      "lead-generation": "#ffc107",
      "sales-promotion": "#dc3545",
      "event-marketing": "#17a2b8",
      other: "#6c757d",
    };

    const color = categoryColors[campaign.category] || categoryColors.other;
    const createdDate = new Date(campaign.createdAt).toLocaleDateString();

    return `
      <div class="campaign-item" data-campaign-id="${campaign.id}">
        <div class="campaign-icon">🎯</div>
        <div class="campaign-content">
          <h4>${campaign.name}</h4>
          <p>${campaign.description || "No description provided"}</p>
          <div class="campaign-meta">
            <span class="campaign-tag" style="background-color: ${color}">
              ${this.formatCategoryName(campaign.category)}
            </span>
            <span class="campaign-tag" style="background-color: var(--text-muted)">
              Created ${createdDate}
            </span>
          </div>
        </div>
        <div class="campaign-actions">
          <button class="btn btn-secondary btn-sm edit-campaign-btn" data-id="${
            campaign.id
          }">
            Edit
          </button>
          <button class="btn btn-danger btn-sm delete-campaign-btn" data-id="${
            campaign.id
          }">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Format category name for display
   */
  formatCategoryName(category) {
    if (!category) return "Other";
    return category
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  /**
   * Attach event listeners for campaign actions
   */
  attachCampaignEventListeners() {
    // Edit campaign buttons
    document.querySelectorAll(".edit-campaign-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const campaignId = parseInt(e.target.dataset.id);
        this.editCampaign(campaignId);
      });
    });

    // Delete campaign buttons
    document.querySelectorAll(".delete-campaign-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const campaignId = parseInt(e.target.dataset.id);
        this.deleteCampaign(campaignId);
      });
    });
  }

  /**
   * Initialize all event listeners
   */
  initializeEventListeners() {
    // Campaign creation buttons
    const createCampaignBtns = [
      "createCampaignBtn",
      "newCampaignBtn",
      "createFirstCampaignBtn",
    ];

    createCampaignBtns.forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener("click", () => this.showCreateCampaignModal());
      }
    });

    // Modal controls
    const closeModalBtns = ["closeCampaignModal", "cancelCampaignBtn"];
    closeModalBtns.forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener("click", () => this.hideCreateCampaignModal());
      }
    });

    // Create campaign form
    const createForm = document.getElementById("createCampaignForm");
    if (createForm) {
      createForm.addEventListener("submit", (e) =>
        this.handleCreateCampaign(e)
      );
    }

    // Clear activity button
    const clearActivityBtn = document.getElementById("clearActivityBtn");
    if (clearActivityBtn) {
      clearActivityBtn.addEventListener("click", () => this.clearActivities());
    }

    // Modal background click
    const modal = document.getElementById("createCampaignModal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.hideCreateCampaignModal();
        }
      });
    }

    // Add login activity
    this.addActivity(
      "login",
      "Dashboard Accessed",
      `Logged in and accessed dashboard`
    );
  }

  /**
   * Show create campaign modal
   */
  showCreateCampaignModal() {
    const modal = document.getElementById("createCampaignModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on first input
      const firstInput = modal.querySelector('input[type="text"]');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 100);
      }
    }
  }

  /**
   * Hide create campaign modal
   */
  hideCreateCampaignModal() {
    const modal = document.getElementById("createCampaignModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";

      // Clear form
      const form = document.getElementById("createCampaignForm");
      if (form) {
        form.reset();
        validationManager.clearFormErrors("createCampaignForm");
      }
    }
  }

  /**
   * Handle create campaign form submission
   */
  async handleCreateCampaign(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const campaignData = {
      name: formData.get("campaignName"),
      description: formData.get("campaignDescription"),
      category: formData.get("campaignCategory"),
      components: formData.getAll("components"),
    };

    // Validate
    const validation = this.validateCampaignData(campaignData);
    if (!validation.isValid) {
      validationManager.displayValidationErrors(
        "campaignErrors",
        validation.errors
      );
      return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Creating...";
    submitBtn.disabled = true;

    try {
      // Save campaign
      const result = storageManager.saveCampaign(campaignData);

      if (result.success) {
        // Update local data
        this.campaigns = storageManager.getCampaigns();

        // Update UI
        this.updateStatistics();
        this.updateCampaignsList();

        // Add activity
        this.addActivity(
          "campaign",
          "Campaign Created",
          `Created campaign: ${campaignData.name}`
        );

        // Hide modal
        this.hideCreateCampaignModal();

        // Show success message
        this.showSuccessMessage("Campaign created successfully!");
      } else {
        validationManager.displayValidationErrors("campaignErrors", [
          result.message || "Failed to create campaign",
        ]);
      }
    } catch (error) {
      console.error("Error creating campaign:", error);
      validationManager.displayValidationErrors("campaignErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  /**
   * Validate campaign data
   */
  validateCampaignData(data) {
    const errors = [];

    // Validate name
    const nameValidation = validationManager.validateLength(
      data.name,
      3,
      50,
      "Campaign name"
    );
    if (!nameValidation.isValid) {
      errors.push(...nameValidation.errors);
    }

    // Validate description
    if (data.description && data.description.length > 500) {
      errors.push("Description must not exceed 500 characters");
    }

    // Validate category
    if (!data.category) {
      errors.push("Please select a campaign category");
    }

    // Validate components
    if (!data.components || data.components.length === 0) {
      errors.push("Please select at least one campaign component");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Edit campaign
   */
  editCampaign(campaignId) {
    const campaign = this.campaigns.find((c) => c.id === campaignId);
    if (!campaign) return;

    // For now, just show the create modal with pre-filled data
    // In a full implementation, you might have a separate edit modal
    this.showCreateCampaignModal();

    // Pre-fill form with campaign data
    setTimeout(() => {
      document.getElementById("campaignName").value = campaign.name;
      document.getElementById("campaignDescription").value =
        campaign.description || "";
      document.getElementById("campaignCategory").value =
        campaign.category || "";

      // Check components
      if (campaign.components) {
        campaign.components.forEach((component) => {
          const checkbox = document.querySelector(
            `input[name="components"][value="${component}"]`
          );
          if (checkbox) checkbox.checked = true;
        });
      }
    }, 100);
  }

  /**
   * Delete campaign
   */
  deleteCampaign(campaignId) {
    const campaign = this.campaigns.find((c) => c.id === campaignId);
    if (!campaign) return;

    if (
      confirm(
        `Are you sure you want to delete the campaign "${campaign.name}"? This action cannot be undone.`
      )
    ) {
      // Delete from storage
      storageManager.deleteCampaign(campaignId);

      // Update local data
      this.campaigns = storageManager.getCampaigns();

      // Update UI
      this.updateStatistics();
      this.updateCampaignsList();

      // Add activity
      this.addActivity(
        "campaign",
        "Campaign Deleted",
        `Deleted campaign: ${campaign.name}`
      );

      this.showSuccessMessage("Campaign deleted successfully");
    }
  }

  /**
   * Show success message
   */
  showSuccessMessage(message) {
    // Create temporary success notification
    const notification = document.createElement("div");
    notification.className = "alert alert-success";
    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      z-index: 1001;
      min-width: 300px;
      animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  /**
   * Refresh dashboard data
   */
  refresh() {
    this.loadDashboardData();
    this.updateStatistics();
    this.updateRecentActivity();
    this.updateCampaignsList();
  }

  /**
   * Get dashboard summary for external use
   */
  getSummary() {
    return {
      user: this.currentUser,
      stats: {
        banners: storageManager.getBanners().length,
        emails: storageManager.getMarketingPages().length,
        landingPages: storageManager.getLandingPages().length,
        campaigns: storageManager.getCampaigns().length,
      },
      recentActivities: this.activities.slice(-5),
      campaigns: this.campaigns,
    };
  }
}

// Create and export a singleton instance
const dashboardManager = new DashboardManager();
window.dashboardManager = dashboardManager; // Make it globally available
