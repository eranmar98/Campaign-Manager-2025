/**
 * Banner Editor for Campaign Manager
 * Handles banner creation, editing, and live preview
 */

class BannerEditor {
  constructor() {
    this.currentBannerType = "square";
    this.currentScale = 1;
    this.currentConfig = {};
    this.isInitialized = false;
    this.savedBanners = [];
  }

  /**
   * Initialize banner editor
   */
  init() {
    if (this.isInitialized) return;

    // Load saved banners
    this.loadSavedBanners();

    // Initialize with default configuration
    this.resetToDefaults();

    // Initialize UI
    this.initializeTemplates();
    this.initializeEventListeners();
    this.updatePreview();

    // Add dashboard activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "banner",
        "Banner Editor Opened",
        "Started creating a new banner"
      );
    }

    this.isInitialized = true;
    console.log("Banner Editor initialized");
  }

  /**
   * Reset banner to default configuration
   */
  resetToDefaults() {
    this.currentConfig = bannerTemplates.getDefaultConfig(
      this.currentBannerType
    );
    this.updateFormControls();
    this.updatePreview();
  }

  /**
   * Load saved banners from storage
   */
  loadSavedBanners() {
    this.savedBanners = storageManager.getBanners();
  }

  /**
   * Initialize template grid
   */
  initializeTemplates() {
    this.updateTemplateGrid();
  }

  /**
   * Update template grid based on current banner type
   */
  updateTemplateGrid() {
    const templateGrid = document.getElementById("templateGrid");
    if (!templateGrid) return;

    const templates = bannerTemplates.getTemplates(this.currentBannerType);

    templateGrid.innerHTML = templates
      .map(
        (template) => `
      <div class="template-item" data-template-id="${template.id}">
        <div class="template-thumbnail" style="background-image: url('${template.thumbnail}')"></div>
        <span class="template-name">${template.name}</span>
      </div>
    `
      )
      .join("");

    // Add click listeners to templates
    templateGrid.querySelectorAll(".template-item").forEach((item) => {
      item.addEventListener("click", () => {
        const templateId = item.dataset.templateId;
        this.applyTemplate(templateId);
        this.updateTemplateSelection(templateId);
      });
    });

    // Select first template by default
    if (templates.length > 0) {
      this.updateTemplateSelection(templates[0].id);
    }
  }

  /**
   * Apply template to current configuration
   */
  applyTemplate(templateId) {
    this.currentConfig = bannerTemplates.applyTemplate(
      this.currentBannerType,
      templateId,
      this.currentConfig
    );

    this.updateFormControls();
    this.updatePreview();
  }

  /**
   * Update template selection UI
   */
  updateTemplateSelection(templateId) {
    const templateGrid = document.getElementById("templateGrid");
    if (!templateGrid) return;

    templateGrid.querySelectorAll(".template-item").forEach((item) => {
      item.classList.remove("active");
      if (item.dataset.templateId === templateId) {
        item.classList.add("active");
      }
    });
  }

  /**
   * Initialize all event listeners
   */
  initializeEventListeners() {
    // Banner type selection
    this.initializeBannerTypeControls();

    // Text controls
    this.initializeTextControls();

    // Typography controls
    this.initializeTypographyControls();

    // Background controls
    this.initializeBackgroundControls();

    // Style controls
    this.initializeStyleControls();

    // Preview controls
    this.initializePreviewControls();

    // Action buttons
    this.initializeActionButtons();

    // Modal controls
    this.initializeModalControls();
  }

  /**
   * Initialize banner type controls
   */
  initializeBannerTypeControls() {
    const squareBtn = document.getElementById("squareTypeBtn");
    const verticalBtn = document.getElementById("verticalTypeBtn");

    if (squareBtn) {
      squareBtn.addEventListener("click", () =>
        this.changeBannerType("square")
      );
    }

    if (verticalBtn) {
      verticalBtn.addEventListener("click", () =>
        this.changeBannerType("vertical")
      );
    }
  }

  /**
   * Change banner type
   */
  changeBannerType(type) {
    if (this.currentBannerType === type) return;

    this.currentBannerType = type;

    // Update UI
    this.updateBannerTypeSelection();
    this.updateTemplateGrid();
    this.updateBannerDimensions();

    // Reset to defaults for new type
    this.resetToDefaults();
  }

  /**
   * Update banner type selection UI
   */
  updateBannerTypeSelection() {
    const squareBtn = document.getElementById("squareTypeBtn");
    const verticalBtn = document.getElementById("verticalTypeBtn");

    if (squareBtn && verticalBtn) {
      squareBtn.classList.toggle("active", this.currentBannerType === "square");
      verticalBtn.classList.toggle(
        "active",
        this.currentBannerType === "vertical"
      );
    }
  }

  /**
   * Update banner dimensions display
   */
  updateBannerDimensions() {
    const dimensionsElement = document.getElementById("bannerDimensions");
    if (!dimensionsElement) return;

    const dimensions =
      this.currentBannerType === "square" ? "250×250px" : "300×600px";
    dimensionsElement.textContent = dimensions;
  }

  /**
   * Initialize text controls
   */
  initializeTextControls() {
    const textArea = document.getElementById("bannerText");
    if (textArea) {
      textArea.addEventListener("input", (e) => {
        this.currentConfig.text = e.target.value;
        this.updatePreview();
      });
    }
  }

  /**
   * Initialize typography controls
   */
  initializeTypographyControls() {
    // Font size
    const fontSize = document.getElementById("fontSize");
    const fontSizeDisplay = document.getElementById("fontSizeDisplay");

    if (fontSize && fontSizeDisplay) {
      fontSize.addEventListener("input", (e) => {
        const value = e.target.value;
        this.currentConfig.fontSize = parseInt(value);
        fontSizeDisplay.textContent = `${value}px`;
        this.updatePreview();
      });
    }

    // Font family
    const fontFamily = document.getElementById("fontFamily");
    if (fontFamily) {
      fontFamily.addEventListener("change", (e) => {
        this.currentConfig.fontFamily = e.target.value;
        this.updatePreview();
      });
    }

    // Font weight
    const fontWeight = document.getElementById("fontWeight");
    if (fontWeight) {
      fontWeight.addEventListener("change", (e) => {
        this.currentConfig.fontWeight = e.target.value;
        this.updatePreview();
      });
    }

    // Text align
    const textAlign = document.getElementById("textAlign");
    if (textAlign) {
      textAlign.addEventListener("change", (e) => {
        this.currentConfig.textAlign = e.target.value;
        this.updatePreview();
      });
    }

    // Text color
    this.initializeColorControl("textColor", "textColorHex", "textColor");
  }

  /**
   * Initialize background controls
   */
  initializeBackgroundControls() {
    // Background type radio buttons
    const backgroundTypeRadios = document.querySelectorAll(
      'input[name="backgroundType"]'
    );
    backgroundTypeRadios.forEach((radio) => {
      radio.addEventListener("change", (e) => {
        this.toggleBackgroundType(e.target.value);
      });
    });

    // Solid color controls
    this.initializeColorControl(
      "backgroundColor",
      "backgroundColorHex",
      "backgroundColor"
    );

    // Gradient controls
    this.initializeColorControl(
      "gradientColor1",
      "gradientColor1Hex",
      "gradientColor1"
    );
    this.initializeColorControl(
      "gradientColor2",
      "gradientColor2Hex",
      "gradientColor2"
    );

    const gradientDirection = document.getElementById("gradientDirection");
    if (gradientDirection) {
      gradientDirection.addEventListener("change", (e) => {
        this.updateGradientBackground();
      });
    }
  }

  /**
   * Initialize color control (color picker + hex input)
   */
  initializeColorControl(colorInputId, hexInputId, configKey) {
    const colorInput = document.getElementById(colorInputId);
    const hexInput = document.getElementById(hexInputId);

    if (colorInput && hexInput) {
      // Color picker change
      colorInput.addEventListener("input", (e) => {
        const color = e.target.value;
        hexInput.value = color;
        this.updateColorConfig(configKey, color);
      });

      // Hex input change
      hexInput.addEventListener("input", (e) => {
        const color = e.target.value;
        if (this.isValidHexColor(color)) {
          colorInput.value = color;
          this.updateColorConfig(configKey, color);
        }
      });

      // Hex input blur - validate and correct if needed
      hexInput.addEventListener("blur", (e) => {
        let color = e.target.value;
        if (!this.isValidHexColor(color)) {
          color = colorInput.value;
          hexInput.value = color;
        }
      });
    }
  }

  /**
   * Update color configuration
   */
  updateColorConfig(configKey, color) {
    if (configKey === "gradientColor1" || configKey === "gradientColor2") {
      // Store gradient colors separately and update gradient
      this[configKey] = color;
      this.updateGradientBackground();
    } else {
      this.currentConfig[configKey] = color;
      this.updatePreview();
    }
  }

  /**
   * Toggle background type
   */
  toggleBackgroundType(type) {
    const solidGroup = document.getElementById("solidColorGroup");
    const gradientGroup = document.getElementById("gradientGroup");

    if (solidGroup && gradientGroup) {
      if (type === "solid") {
        solidGroup.style.display = "block";
        gradientGroup.style.display = "none";
        this.currentConfig.backgroundGradient = "none";
      } else {
        solidGroup.style.display = "none";
        gradientGroup.style.display = "block";
        this.updateGradientBackground();
      }
      this.updatePreview();
    }
  }

  /**
   * Update gradient background
   */
  updateGradientBackground() {
    const color1 =
      this.gradientColor1 ||
      document.getElementById("gradientColor1")?.value ||
      "#007bff";
    const color2 =
      this.gradientColor2 ||
      document.getElementById("gradientColor2")?.value ||
      "#0056b3";
    const direction =
      document.getElementById("gradientDirection")?.value || "to right";

    this.currentConfig.backgroundGradient = `linear-gradient(${direction}, ${color1}, ${color2})`;
    this.updatePreview();
  }

  /**
   * Initialize style controls
   */
  initializeStyleControls() {
    // Padding
    this.initializeRangeControl("padding", "paddingDisplay", "padding", "px");

    // Border radius
    this.initializeRangeControl(
      "borderRadius",
      "borderRadiusDisplay",
      "borderRadius",
      "px"
    );

    // Border style
    const borderStyle = document.getElementById("borderStyle");
    if (borderStyle) {
      borderStyle.addEventListener("change", (e) => {
        this.currentConfig.border = e.target.value;
        this.updatePreview();
      });
    }

    // Box shadow
    const boxShadow = document.getElementById("boxShadow");
    if (boxShadow) {
      boxShadow.addEventListener("change", (e) => {
        this.currentConfig.boxShadow = e.target.value;
        this.updatePreview();
      });
    }
  }

  /**
   * Initialize range control
   */
  initializeRangeControl(inputId, displayId, configKey, unit) {
    const input = document.getElementById(inputId);
    const display = document.getElementById(displayId);

    if (input && display) {
      input.addEventListener("input", (e) => {
        const value = e.target.value;
        this.currentConfig[configKey] = parseInt(value);
        display.textContent = `${value}${unit}`;
        this.updatePreview();
      });
    }
  }

  /**
   * Initialize preview controls
   */
  initializePreviewControls() {
    const resetBtn = document.getElementById("resetBannerBtn");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const fitToViewBtn = document.getElementById("fitToViewBtn");

    if (resetBtn) {
      resetBtn.addEventListener("click", () => this.resetToDefaults());
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => this.adjustZoom(0.1));
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => this.adjustZoom(-0.1));
    }

    if (fitToViewBtn) {
      fitToViewBtn.addEventListener("click", () => this.fitToView());
    }
  }

  /**
   * Initialize action buttons
   */
  initializeActionButtons() {
    const saveBtn = document.getElementById("saveBannerBtn");
    const loadBtn = document.getElementById("loadBannerBtn");
    const exportBtn = document.getElementById("exportBannerBtn");

    if (saveBtn) {
      saveBtn.addEventListener("click", () => this.showSaveModal());
    }

    if (loadBtn) {
      loadBtn.addEventListener("click", () => this.showLoadModal());
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportBanner());
    }
  }

  /**
   * Initialize modal controls
   */
  initializeModalControls() {
    // Save modal
    const saveBannerForm = document.getElementById("saveBannerForm");
    const closeSaveModal = document.getElementById("closeSaveModal");
    const cancelSaveBtn = document.getElementById("cancelSaveBtn");

    if (saveBannerForm) {
      saveBannerForm.addEventListener("submit", (e) =>
        this.handleSaveBanner(e)
      );
    }

    if (closeSaveModal) {
      closeSaveModal.addEventListener("click", () => this.hideSaveModal());
    }

    if (cancelSaveBtn) {
      cancelSaveBtn.addEventListener("click", () => this.hideSaveModal());
    }

    // Load modal
    const closeLoadModal = document.getElementById("closeLoadModal");
    if (closeLoadModal) {
      closeLoadModal.addEventListener("click", () => this.hideLoadModal());
    }

    // Modal background clicks
    document
      .getElementById("saveBannerModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "saveBannerModal") this.hideSaveModal();
      });

    document
      .getElementById("loadBannerModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "loadBannerModal") this.hideLoadModal();
      });
  }

  /**
   * Update all form controls with current configuration
   */
  updateFormControls() {
    // Text content
    const textArea = document.getElementById("bannerText");
    if (textArea) textArea.value = this.currentConfig.text || "";

    // Typography
    this.updateFormControl("fontSize", this.currentConfig.fontSize);
    this.updateFormControl("fontFamily", this.currentConfig.fontFamily);
    this.updateFormControl("fontWeight", this.currentConfig.fontWeight);
    this.updateFormControl("textAlign", this.currentConfig.textAlign);

    // Colors
    this.updateColorControls("textColor", this.currentConfig.textColor);
    this.updateColorControls(
      "backgroundColor",
      this.currentConfig.backgroundColor
    );

    // Background type
    const backgroundType =
      this.currentConfig.backgroundGradient &&
      this.currentConfig.backgroundGradient !== "none"
        ? "gradient"
        : "solid";
    const backgroundRadio = document.querySelector(
      `input[name="backgroundType"][value="${backgroundType}"]`
    );
    if (backgroundRadio) {
      backgroundRadio.checked = true;
      this.toggleBackgroundType(backgroundType);
    }

    // Style controls
    this.updateRangeControl(
      "padding",
      "paddingDisplay",
      this.currentConfig.padding,
      "px"
    );
    this.updateRangeControl(
      "borderRadius",
      "borderRadiusDisplay",
      this.currentConfig.borderRadius,
      "px"
    );
    this.updateFormControl("borderStyle", this.currentConfig.border);
    this.updateFormControl("boxShadow", this.currentConfig.boxShadow);

    // Update displays
    this.updateBannerDimensions();
    this.updateBannerTypeSelection();
  }

  /**
   * Update form control value
   */
  updateFormControl(elementId, value) {
    const element = document.getElementById(elementId);
    if (element && value !== undefined) {
      element.value = value;
    }
  }

  /**
   * Update color controls
   */
  updateColorControls(baseId, color) {
    if (!color) return;

    const colorInput = document.getElementById(baseId);
    const hexInput = document.getElementById(baseId + "Hex");

    if (colorInput) colorInput.value = color;
    if (hexInput) hexInput.value = color;
  }

  /**
   * Update range control
   */
  updateRangeControl(inputId, displayId, value, unit) {
    const input = document.getElementById(inputId);
    const display = document.getElementById(displayId);

    if (input && value !== undefined) {
      input.value = value;
    }
    if (display && value !== undefined) {
      display.textContent = `${value}${unit}`;
    }
  }

  /**
   * Update live preview
   */
  updatePreview() {
    const preview = document.getElementById("bannerPreview");
    if (!preview) return;

    // Update banner type class
    preview.className = `banner-preview ${this.currentBannerType}-banner`;

    // Generate and apply styles
    const styles = bannerTemplates.generateStyles(this.currentConfig);

    Object.assign(preview.style, styles);

    // Update text content
    preview.textContent = this.currentConfig.text || "Your Text Here";

    // Apply current scale
    preview.style.transform = `scale(${this.currentScale})`;
  }

  /**
   * Adjust zoom level
   */
  adjustZoom(delta) {
    const newScale = Math.max(0.1, Math.min(3, this.currentScale + delta));
    this.setZoom(newScale);
  }

  /**
   * Set zoom level
   */
  setZoom(scale) {
    this.currentScale = scale;
    const preview = document.getElementById("bannerPreview");
    const scaleDisplay = document.getElementById("scaleDisplay");

    if (preview) {
      preview.style.transform = `scale(${scale})`;
    }

    if (scaleDisplay) {
      scaleDisplay.textContent = `${Math.round(scale * 100)}%`;
    }
  }

  /**
   * Fit banner to view
   */
  fitToView() {
    const wrapper = document.getElementById("previewWrapper");
    const preview = document.getElementById("bannerPreview");

    if (!wrapper || !preview) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const previewRect = preview.getBoundingClientRect();

    // Calculate scale to fit with some padding
    const scaleX =
      (wrapperRect.width - 40) / (previewRect.width / this.currentScale);
    const scaleY =
      (wrapperRect.height - 40) / (previewRect.height / this.currentScale);
    const scale = Math.min(scaleX, scaleY, 1); // Don't scale up beyond 100%

    this.setZoom(scale);
  }

  /**
   * Show save modal
   */
  showSaveModal() {
    const modal = document.getElementById("saveBannerModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on name input
      const nameInput = document.getElementById("bannerName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 100);
      }
    }
  }

  /**
   * Hide save modal
   */
  hideSaveModal() {
    const modal = document.getElementById("saveBannerModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";

      // Clear form
      const form = document.getElementById("saveBannerForm");
      if (form) {
        form.reset();
        validationManager.clearFormErrors("saveBannerForm");
      }
    }
  }

  /**
   * Handle save banner form submission
   */
  async handleSaveBanner(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const bannerData = {
      name: formData.get("bannerName"),
      description: formData.get("bannerDescription"),
      type: this.currentBannerType,
      config: { ...this.currentConfig },
      dimensions: this.currentBannerType === "square" ? "250x250" : "300x600",
    };

    // Validate
    const validation = this.validateBannerData(bannerData);
    if (!validation.isValid) {
      validationManager.displayValidationErrors(
        "saveErrors",
        validation.errors
      );
      return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Saving...";
    submitBtn.disabled = true;

    try {
      // Save banner
      const result = storageManager.saveBanner(bannerData);

      if (result.success) {
        // Update local data
        this.loadSavedBanners();

        // Add activity
        if (window.dashboardManager) {
          dashboardManager.addActivity(
            "banner",
            "Banner Saved",
            `Saved ${this.currentBannerType} banner: ${bannerData.name}`
          );
        }

        // Hide modal
        this.hideSaveModal();

        // Show success message
        this.showSuccessMessage("Banner saved successfully!");
      } else {
        validationManager.displayValidationErrors("saveErrors", [
          result.message || "Failed to save banner",
        ]);
      }
    } catch (error) {
      console.error("Error saving banner:", error);
      validationManager.displayValidationErrors("saveErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  /**
   * Validate banner data
   */
  validateBannerData(data) {
    const errors = [];

    // Validate name
    const nameValidation = validationManager.validateLength(
      data.name,
      1,
      50,
      "Banner name"
    );
    if (!nameValidation.isValid) {
      errors.push(...nameValidation.errors);
    }

    // Validate description
    if (data.description && data.description.length > 200) {
      errors.push("Description must not exceed 200 characters");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Show load modal
   */
  showLoadModal() {
    const modal = document.getElementById("loadBannerModal");
    if (modal) {
      this.updateSavedBannersList();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  }

  /**
   * Hide load modal
   */
  hideLoadModal() {
    const modal = document.getElementById("loadBannerModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  /**
   * Update saved banners list
   */
  updateSavedBannersList() {
    const listContainer = document.getElementById("savedBannersList");
    if (!listContainer) return;

    if (this.savedBanners.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎨</div>
          <h3>No saved banners</h3>
          <p>Create and save banners to see them here</p>
        </div>
      `;
      return;
    }

    // Sort banners by date (newest first)
    const sortedBanners = [...this.savedBanners].sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt) -
        new Date(a.updatedAt || a.createdAt)
    );

    listContainer.innerHTML = sortedBanners
      .map((banner) => this.createSavedBannerHTML(banner))
      .join("");

    // Attach event listeners
    this.attachSavedBannerEventListeners();
  }

  /**
   * Create HTML for saved banner item
   */
  createSavedBannerHTML(banner) {
    const date = new Date(
      banner.updatedAt || banner.createdAt
    ).toLocaleDateString();

    return `
      <div class="saved-banner-item" data-banner-id="${banner.id}">
        <div class="banner-thumbnail">
          ${banner.type === "square" ? "🟩" : "📱"}
        </div>
        <div class="banner-info">
          <h4>${banner.name}</h4>
          <p>${banner.description || "No description"}</p>
          <div class="banner-meta">
            <span class="banner-tag">${banner.type}</span>
            <span class="banner-tag">${banner.dimensions}</span>
            <span class="banner-tag">${date}</span>
          </div>
        </div>
        <div class="banner-actions">
          <button class="btn btn-primary btn-sm load-banner-btn" data-id="${
            banner.id
          }">
            Load
          </button>
          <button class="btn btn-danger btn-sm delete-banner-btn" data-id="${
            banner.id
          }">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Attach event listeners for saved banner items
   */
  attachSavedBannerEventListeners() {
    // Load banner buttons
    document.querySelectorAll(".load-banner-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const bannerId = parseInt(e.target.dataset.id);
        this.loadBanner(bannerId);
      });
    });

    // Delete banner buttons
    document.querySelectorAll(".delete-banner-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const bannerId = parseInt(e.target.dataset.id);
        this.deleteSavedBanner(bannerId);
      });
    });

    // Click on banner item to load
    document.querySelectorAll(".saved-banner-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const bannerId = parseInt(item.dataset.bannerId);
          this.loadBanner(bannerId);
        }
      });
    });
  }

  /**
   * Load banner
   */
  loadBanner(bannerId) {
    const banner = this.savedBanners.find((b) => b.id === bannerId);
    if (!banner) return;

    // Update current configuration
    this.currentBannerType = banner.type;
    this.currentConfig = { ...banner.config };

    // Update UI
    this.updateBannerTypeSelection();
    this.updateTemplateGrid();
    this.updateFormControls();
    this.updatePreview();

    // Hide modal
    this.hideLoadModal();

    // Add activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "banner",
        "Banner Loaded",
        `Loaded banner: ${banner.name}`
      );
    }

    this.showSuccessMessage(`Banner "${banner.name}" loaded successfully!`);
  }

  /**
   * Delete saved banner
   */
  deleteSavedBanner(bannerId) {
    const banner = this.savedBanners.find((b) => b.id === bannerId);
    if (!banner) return;

    if (
      confirm(
        `Are you sure you want to delete "${banner.name}"? This action cannot be undone.`
      )
    ) {
      // Delete from storage
      storageManager.deleteBanner(bannerId);

      // Update local data
      this.loadSavedBanners();

      // Update list
      this.updateSavedBannersList();

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "banner",
          "Banner Deleted",
          `Deleted banner: ${banner.name}`
        );
      }

      this.showSuccessMessage("Banner deleted successfully");
    }
  }

  /**
   * Export banner as image (simplified version)
   */
  exportBanner() {
    const preview = document.getElementById("bannerPreview");
    if (!preview) return;

    // Create a canvas element
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    // Set canvas dimensions
    if (this.currentBannerType === "square") {
      canvas.width = 250;
      canvas.height = 250;
    } else {
      canvas.width = 300;
      canvas.height = 600;
    }

    // Apply background
    if (
      this.currentConfig.backgroundGradient &&
      this.currentConfig.backgroundGradient !== "none"
    ) {
      // For simplicity, use solid color for export
      ctx.fillStyle = this.currentConfig.backgroundColor || "#ffffff";
    } else {
      ctx.fillStyle = this.currentConfig.backgroundColor || "#ffffff";
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add text
    ctx.fillStyle = this.currentConfig.textColor || "#000000";
    ctx.font = `${this.currentConfig.fontWeight || "normal"} ${
      this.currentConfig.fontSize || 24
    }px ${this.currentConfig.fontFamily || "Arial"}`;
    ctx.textAlign = this.currentConfig.textAlign || "center";
    ctx.textBaseline = "middle";

    const text = this.currentConfig.text || "Your Text Here";
    const lines = text.split("\n");
    const lineHeight = (this.currentConfig.fontSize || 24) * 1.2;
    const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, index) => {
      const y = startY + index * lineHeight;
      const x =
        this.currentConfig.textAlign === "left"
          ? 20
          : this.currentConfig.textAlign === "right"
          ? canvas.width - 20
          : canvas.width / 2;
      ctx.fillText(line, x, y);
    });

    // Download the image
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `banner-${this.currentBannerType}-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "banner",
          "Banner Exported",
          `Exported ${this.currentBannerType} banner as image`
        );
      }

      this.showSuccessMessage("Banner exported successfully!");
    });
  }

  /**
   * Validate hex color
   */
  isValidHexColor(hex) {
    return /^#[0-9A-F]{6}$/i.test(hex);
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
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 3000);
  }

  /**
   * Get current banner configuration
   */
  getCurrentConfig() {
    return {
      type: this.currentBannerType,
      config: { ...this.currentConfig },
    };
  }

  /**
   * Set banner configuration
   */
  setConfig(bannerType, config) {
    this.currentBannerType = bannerType;
    this.currentConfig = { ...config };
    this.updateFormControls();
    this.updatePreview();
  }
}

// Create and export a singleton instance
const bannerEditor = new BannerEditor();
window.bannerEditor = bannerEditor; // Make it globally available
