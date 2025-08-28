/**
 * Navigation Utilities for Campaign Manager
 * Handles page navigation and menu management
 */

class NavigationManager {
  constructor() {
    this.currentPage = this.getCurrentPage();
    this.menuItems = [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "dashboard.html",
        icon: "🏠",
      },
      {
        id: "banner-editor",
        label: "Banner Editor",
        href: "banner-editor.html",
        icon: "🎨",
      },
      {
        id: "marketing-editor",
        label: "Email Editor",
        href: "marketing-editor.html",
        icon: "📧",
      },
      {
        id: "landing-editor",
        label: "Landing Pages",
        href: "landing-editor.html",
        icon: "🌐",
      },
    ];
  }

  /**
   * Get current page identifier
   */
  getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split("/").pop() || "index.html";

    // Remove .html extension for page ID
    return filename.replace(".html", "") || "index";
  }

  /**
   * Navigate to a specific page
   */
  navigateTo(href) {
    if (href && href !== "#") {
      window.location.href = href;
    }
  }

  /**
   * Create navigation menu HTML
   */
  createNavigationMenu() {
    const nav = document.createElement("nav");
    nav.className = "nav";

    // Brand/Logo
    const brand = document.createElement("a");
    brand.className = "nav-brand";
    brand.href = "dashboard.html";
    brand.textContent = "Campaign Manager";

    // Mobile menu toggle button
    const mobileToggle = document.createElement("button");
    mobileToggle.className = "mobile-menu-toggle";
    mobileToggle.innerHTML = "☰";
    mobileToggle.setAttribute("aria-label", "Toggle navigation menu");

    // Add inline styles for immediate effect
    mobileToggle.style.display = "none";
    mobileToggle.style.background = "none";
    mobileToggle.style.border = "none";
    mobileToggle.style.fontSize = "var(--font-size-lg)";
    mobileToggle.style.cursor = "pointer";
    mobileToggle.style.padding = "var(--spacing-sm)";
    mobileToggle.style.marginLeft = "auto";

    // Menu container
    const menuContainer = document.createElement("div");
    menuContainer.className = "nav-menu";

    // Create menu items
    const menuList = document.createElement("ul");
    menuList.className = "nav-list";

    this.menuItems.forEach((item) => {
      const menuItem = document.createElement("li");
      menuItem.className = "nav-item";

      const menuLink = document.createElement("a");
      menuLink.className = "nav-link";
      menuLink.href = item.href;
      menuLink.innerHTML = `${item.icon} ${item.label}`;

      // Mark current page as active
      if (this.currentPage === item.id) {
        menuLink.classList.add("active");
      }

      menuItem.appendChild(menuLink);
      menuList.appendChild(menuItem);
    });

    // User menu
    const userMenu = this.createUserMenu();

    menuContainer.appendChild(menuList);
    menuContainer.appendChild(userMenu);

    // Add mobile toggle functionality
    mobileToggle.addEventListener("click", () => {
      menuContainer.classList.toggle("nav-menu-open");
      mobileToggle.classList.toggle("active");

      // Update aria-expanded attribute for accessibility
      const isExpanded = menuContainer.classList.contains("nav-menu-open");
      mobileToggle.setAttribute("aria-expanded", isExpanded);
    });

    // Close menu when clicking on a link (mobile)
    menuList.addEventListener("click", (e) => {
      if (e.target.classList.contains("nav-link")) {
        menuContainer.classList.remove("nav-menu-open");
        mobileToggle.classList.remove("active");
        mobileToggle.setAttribute("aria-expanded", "false");
      }
    });

    nav.appendChild(brand);
    nav.appendChild(mobileToggle);
    nav.appendChild(menuContainer);

    // Add mobile styles
    this.addMobileStyles();

    return nav;
  }

  /**
   * Create user menu (logout, profile, etc.)
   */
  createUserMenu() {
    const userMenuContainer = document.createElement("div");
    userMenuContainer.className = "user-menu";
    userMenuContainer.style.marginLeft = "var(--spacing-lg)";

    const currentUser = authManager.getCurrentUser();

    if (currentUser) {
      // User info
      const userInfo = document.createElement("span");
      userInfo.style.marginRight = "var(--spacing-md)";
      userInfo.style.color = "var(--text-secondary)";
      userInfo.textContent = `Welcome, ${currentUser.username}`;

      // Logout button
      const logoutBtn = document.createElement("button");
      logoutBtn.className = "btn btn-secondary";
      logoutBtn.style.padding = "var(--spacing-xs) var(--spacing-md)";
      logoutBtn.style.fontSize = "var(--font-size-sm)";
      logoutBtn.textContent = "Logout";
      logoutBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to logout?")) {
          authManager.logout();
        }
      });

      userMenuContainer.appendChild(userInfo);
      userMenuContainer.appendChild(logoutBtn);
    }

    return userMenuContainer;
  }

  /**
   * Insert navigation into page
   */
  insertNavigation(containerId = null) {
    const nav = this.createNavigationMenu();

    if (containerId) {
      const container = document.getElementById(containerId);
      if (container) {
        container.appendChild(nav);
      }
    } else {
      // Insert at the beginning of the body
      document.body.insertBefore(nav, document.body.firstChild);
    }
  }

  /**
   * Create breadcrumb navigation
   */
  createBreadcrumb(items) {
    const breadcrumb = document.createElement("nav");
    breadcrumb.className = "breadcrumb";
    breadcrumb.style.padding = "var(--spacing-md)";
    breadcrumb.style.backgroundColor = "var(--bg-primary)";
    breadcrumb.style.borderBottom = "1px solid var(--border-color)";

    const breadcrumbList = document.createElement("ol");
    breadcrumbList.style.listStyle = "none";
    breadcrumbList.style.display = "flex";
    breadcrumbList.style.margin = "0";
    breadcrumbList.style.padding = "0";

    items.forEach((item, index) => {
      const breadcrumbItem = document.createElement("li");
      breadcrumbItem.style.display = "flex";
      breadcrumbItem.style.alignItems = "center";

      if (index > 0) {
        const separator = document.createElement("span");
        separator.textContent = " / ";
        separator.style.margin = "0 var(--spacing-sm)";
        separator.style.color = "var(--text-muted)";
        breadcrumbItem.appendChild(separator);
      }

      if (item.href && index < items.length - 1) {
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.label;
        link.style.color = "var(--primary-color)";
        link.style.textDecoration = "none";
        breadcrumbItem.appendChild(link);
      } else {
        const span = document.createElement("span");
        span.textContent = item.label;
        span.style.color = "var(--text-primary)";
        span.style.fontWeight = "500";
        breadcrumbItem.appendChild(span);
      }

      breadcrumbList.appendChild(breadcrumbItem);
    });

    breadcrumb.appendChild(breadcrumbList);
    return breadcrumb;
  }

  /**
   * Insert breadcrumb into page
   */
  insertBreadcrumb(items, containerId = null) {
    const breadcrumb = this.createBreadcrumb(items);

    if (containerId) {
      const container = document.getElementById(containerId);
      if (container) {
        container.appendChild(breadcrumb);
      }
    } else {
      // Insert after navigation
      const nav = document.querySelector(".nav");
      if (nav && nav.nextSibling) {
        nav.parentNode.insertBefore(breadcrumb, nav.nextSibling);
      } else if (nav) {
        nav.parentNode.appendChild(breadcrumb);
      }
    }
  }

  /**
   * Add mobile styles for navigation
   */
  addMobileStyles() {
    // Check if styles are already added
    if (document.getElementById("navigation-mobile-styles")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "navigation-mobile-styles";
    style.textContent = `
      /* Mobile Navigation Styles */
      .nav-list {
        list-style: none;
        display: flex;
        margin: 0;
        padding: 0;
      }
      
      .nav-link.active {
        color: var(--primary-color);
        font-weight: 600;
      }

      @media (max-width: 768px) {
        .mobile-menu-toggle {
          display: block !important;
        }
        
        .nav-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--bg-primary);
          border-top: 1px solid var(--border-color);
          box-shadow: var(--box-shadow);
          margin-left: 0 !important;
        }
        
        .nav-menu.nav-menu-open {
          display: block !important;
        }
        
        .nav-list {
          flex-direction: column !important;
        }
        
        .nav-item {
          margin: 0 !important;
          border-bottom: 1px solid var(--border-color);
        }
        
        .nav-link {
          display: block;
          padding: var(--spacing-md) var(--spacing-lg);
        }
        
        .user-menu {
          padding: var(--spacing-md) var(--spacing-lg);
          border-top: 1px solid var(--border-color);
          margin-left: 0 !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Make navigation responsive
   */
  makeNavigationResponsive() {
    // Navigation responsiveness is now handled directly in createNavigationMenu()
    // This method is kept for backwards compatibility but does nothing
  }

  /**
   * Highlight current page in navigation
   */
  highlightCurrentPage() {
    const navLinks = document.querySelectorAll(".nav-link");
    const currentPageHref = this.currentPage + ".html";

    navLinks.forEach((link) => {
      if (link.getAttribute("href") === currentPageHref) {
        link.style.color = "var(--primary-color)";
        link.style.fontWeight = "600";
      }
    });
  }

  /**
   * Initialize navigation for current page
   */
  init() {
    // Only add navigation if not on login page
    if (this.currentPage !== "index") {
      this.insertNavigation();
      // Note: makeNavigationResponsive() removed - responsiveness is built into createNavigationMenu()

      // Add appropriate breadcrumb based on page
      this.addPageBreadcrumb();
    }
  }

  /**
   * Add breadcrumb based on current page
   */
  addPageBreadcrumb() {
    const breadcrumbMap = {
      dashboard: [{ label: "Dashboard", href: null }],
      "banner-editor": [
        { label: "Dashboard", href: "dashboard.html" },
        { label: "Banner Editor", href: null },
      ],
      "marketing-editor": [
        { label: "Dashboard", href: "dashboard.html" },
        { label: "Email Editor", href: null },
      ],
      "landing-editor": [
        { label: "Dashboard", href: "dashboard.html" },
        { label: "Landing Pages", href: null },
      ],
    };

    const breadcrumbItems = breadcrumbMap[this.currentPage];
    if (breadcrumbItems) {
      this.insertBreadcrumb(breadcrumbItems);
    }
  }

  /**
   * Show loading state
   */
  showLoading(message = "Loading...") {
    const existing = document.getElementById("loadingOverlay");
    if (existing) return;

    const overlay = document.createElement("div");
    overlay.id = "loadingOverlay";
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.9);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      font-size: var(--font-size-lg);
      color: var(--text-secondary);
    `;
    overlay.textContent = message;

    document.body.appendChild(overlay);
  }

  /**
   * Hide loading state
   */
  hideLoading() {
    const overlay = document.getElementById("loadingOverlay");
    if (overlay) {
      overlay.remove();
    }
  }
}

// Create and export a singleton instance
const navigationManager = new NavigationManager();
window.navigationManager = navigationManager; // Make it globally available
