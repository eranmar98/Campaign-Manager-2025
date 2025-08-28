/**
 * Local Storage Utilities for Campaign Manager
 * Handles all data persistence operations
 */

class StorageManager {
  constructor() {
    this.keys = {
      USERS: "campaign_manager_users",
      CURRENT_USER: "campaign_manager_current_user",
      BANNERS: "campaign_manager_banners",
      MARKETING_PAGES: "campaign_manager_marketing_pages",
      LANDING_PAGES: "campaign_manager_landing_pages",
      CAMPAIGNS: "campaign_manager_campaigns",
    };

    // Initialize default data on first load
    this.initializeDefaultData();
  }

  /**
   * Generic methods for Local Storage operations
   */
  setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return false;
    }
  }

  getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return null;
    }
  }

  removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error("Error removing from localStorage:", error);
      return false;
    }
  }

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      return false;
    }
  }

  /**
   * User Management
   */
  getUsers() {
    return this.getItem(this.keys.USERS) || [];
  }

  saveUsers(users) {
    return this.setItem(this.keys.USERS, users);
  }

  addUser(user) {
    const users = this.getUsers();
    const existingUser = users.find((u) => u.username === user.username);

    if (existingUser) {
      return { success: false, message: "User already exists" };
    }

    users.push({
      id: Date.now(),
      username: user.username,
      password: user.password, // In a real app, this would be hashed
      createdAt: new Date().toISOString(),
    });

    if (this.saveUsers(users)) {
      return { success: true, message: "User created successfully" };
    } else {
      return { success: false, message: "Failed to save user" };
    }
  }

  validateUser(username, password) {
    const users = this.getUsers();
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    return user || null;
  }

  getCurrentUser() {
    return this.getItem(this.keys.CURRENT_USER);
  }

  setCurrentUser(user) {
    return this.setItem(this.keys.CURRENT_USER, user);
  }

  logout() {
    return this.removeItem(this.keys.CURRENT_USER);
  }

  /**
   * Banner Management
   */
  getBanners() {
    return this.getItem(this.keys.BANNERS) || [];
  }

  saveBanner(banner) {
    const banners = this.getBanners();
    const bannerId = banner.id || Date.now();

    const bannerData = {
      ...banner,
      id: bannerId,
      updatedAt: new Date().toISOString(),
    };

    const existingIndex = banners.findIndex((b) => b.id === bannerId);

    if (existingIndex >= 0) {
      banners[existingIndex] = bannerData;
    } else {
      bannerData.createdAt = new Date().toISOString();
      banners.push(bannerData);
    }

    if (this.setItem(this.keys.BANNERS, banners)) {
      return { success: true, banner: bannerData };
    } else {
      return { success: false, message: "Failed to save banner" };
    }
  }

  deleteBanner(bannerId) {
    const banners = this.getBanners();
    const filteredBanners = banners.filter((b) => b.id !== bannerId);
    return this.setItem(this.keys.BANNERS, filteredBanners);
  }

  /**
   * Marketing Page Management
   */
  getMarketingPages() {
    return this.getItem(this.keys.MARKETING_PAGES) || [];
  }

  saveMarketingPage(page) {
    const pages = this.getMarketingPages();
    const pageId = page.id || Date.now();

    const pageData = {
      ...page,
      id: pageId,
      updatedAt: new Date().toISOString(),
    };

    const existingIndex = pages.findIndex((p) => p.id === pageId);

    if (existingIndex >= 0) {
      pages[existingIndex] = pageData;
    } else {
      pageData.createdAt = new Date().toISOString();
      pages.push(pageData);
    }

    if (this.setItem(this.keys.MARKETING_PAGES, pages)) {
      return { success: true, page: pageData };
    } else {
      return { success: false, message: "Failed to save marketing page" };
    }
  }

  deleteMarketingPage(pageId) {
    const pages = this.getMarketingPages();
    const filteredPages = pages.filter((p) => p.id !== pageId);
    return this.setItem(this.keys.MARKETING_PAGES, filteredPages);
  }

  /**
   * Landing Page Management
   */
  getLandingPages() {
    return this.getItem(this.keys.LANDING_PAGES) || [];
  }

  saveLandingPage(page) {
    const pages = this.getLandingPages();
    const pageId = page.id || Date.now();

    const pageData = {
      ...page,
      id: pageId,
      updatedAt: new Date().toISOString(),
    };

    const existingIndex = pages.findIndex((p) => p.id === pageId);

    if (existingIndex >= 0) {
      pages[existingIndex] = pageData;
    } else {
      pageData.createdAt = new Date().toISOString();
      pages.push(pageData);
    }

    if (this.setItem(this.keys.LANDING_PAGES, pages)) {
      return { success: true, page: pageData };
    } else {
      return { success: false, message: "Failed to save landing page" };
    }
  }

  deleteLandingPage(pageId) {
    const pages = this.getLandingPages();
    const filteredPages = pages.filter((p) => p.id !== pageId);
    return this.setItem(this.keys.LANDING_PAGES, filteredPages);
  }

  /**
   * Campaign Management
   */
  getCampaigns() {
    return this.getItem(this.keys.CAMPAIGNS) || [];
  }

  saveCampaign(campaign) {
    const campaigns = this.getCampaigns();
    const campaignId = campaign.id || Date.now();

    const campaignData = {
      ...campaign,
      id: campaignId,
      updatedAt: new Date().toISOString(),
    };

    const existingIndex = campaigns.findIndex((c) => c.id === campaignId);

    if (existingIndex >= 0) {
      campaigns[existingIndex] = campaignData;
    } else {
      campaignData.createdAt = new Date().toISOString();
      campaigns.push(campaignData);
    }

    if (this.setItem(this.keys.CAMPAIGNS, campaigns)) {
      return { success: true, campaign: campaignData };
    } else {
      return { success: false, message: "Failed to save campaign" };
    }
  }

  deleteCampaign(campaignId) {
    const campaigns = this.getCampaigns();
    const filteredCampaigns = campaigns.filter((c) => c.id !== campaignId);
    return this.setItem(this.keys.CAMPAIGNS, filteredCampaigns);
  }

  /**
   * Initialize default data for testing
   */
  initializeDefaultData() {
    // Create default user if no users exist
    const users = this.getUsers();
    if (users.length === 0) {
      this.addUser({
        username: "admin",
        password: "admin123",
      });
      console.log("Default user created: admin/admin123");
    }
  }

  /**
   * Export all data for backup
   */
  exportAllData() {
    return {
      users: this.getUsers(),
      banners: this.getBanners(),
      marketingPages: this.getMarketingPages(),
      landingPages: this.getLandingPages(),
      campaigns: this.getCampaigns(),
      exportDate: new Date().toISOString(),
    };
  }

  /**
   * Import data from backup
   */
  importAllData(data) {
    try {
      if (data.users) this.saveUsers(data.users);
      if (data.banners) this.setItem(this.keys.BANNERS, data.banners);
      if (data.marketingPages)
        this.setItem(this.keys.MARKETING_PAGES, data.marketingPages);
      if (data.landingPages)
        this.setItem(this.keys.LANDING_PAGES, data.landingPages);
      if (data.campaigns) this.setItem(this.keys.CAMPAIGNS, data.campaigns);
      return { success: true, message: "Data imported successfully" };
    } catch (error) {
      console.error("Error importing data:", error);
      return { success: false, message: "Failed to import data" };
    }
  }
}

// Create and export a singleton instance
const storageManager = new StorageManager();
window.storageManager = storageManager; // Make it globally available
