/**
 * Landing Page Editor for Campaign Manager
 * Handles landing page creation, editing, and live preview
 */

class LandingEditor {
  constructor() {
    this.currentTemplate = null;
    this.currentLandingData = null;
    this.isInitialized = false;
    this.savedLandings = [];
    this.editingItemIndex = -1;
    this.editingItemType = null;
    this.isMobileView = false;
  }

  /**
   * Initialize landing page editor
   */
  init() {
    if (this.isInitialized) return;

    // Load saved landing pages
    this.loadSavedLandings();

    // Initialize with default template
    this.loadTemplate("hero");

    // Initialize UI
    this.initializeTemplates();
    this.initializeEventListeners();
    this.updatePreview();

    // Add dashboard activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "landing",
        "Landing Page Editor Opened",
        "Started creating a new landing page"
      );
    }

    this.isInitialized = true;
    console.log("Landing Page Editor initialized");
  }

  /**
   * Load saved landing pages from storage
   */
  loadSavedLandings() {
    this.savedLandings = storageManager.getLandingPages();
  }

  /**
   * Load landing page template
   */
  loadTemplate(templateId) {
    const template = landingTemplates.getTemplate(templateId);
    if (!template) {
      console.error("Template not found:", templateId);
      return;
    }

    this.currentTemplate = template;
    this.currentLandingData = {
      templateId: templateId,
      config: { ...template.config },
      layout: { ...template.layout },
      structure: JSON.parse(JSON.stringify(template.structure)), // Deep clone
    };

    this.updateFormControls();
    this.updateDynamicContent();
    this.updatePreview();
  }

  /**
   * Initialize templates display
   */
  initializeTemplates() {
    const templateGrid = document.getElementById("landingTemplateGrid");
    if (!templateGrid) return;

    const templates = landingTemplates.getTemplates();

    templateGrid.innerHTML = templates
      .map(
        (template) => `
      <div class="template-item" data-template-id="${template.id}">
        <div class="template-thumbnail" style="background-image: url('${template.thumbnail}')"></div>
        <div class="template-name">${template.name}</div>
        <div class="template-description">${template.description}</div>
      </div>
    `
      )
      .join("");

    // Add click listeners to templates
    templateGrid.querySelectorAll(".template-item").forEach((item) => {
      item.addEventListener("click", () => {
        const templateId = item.dataset.templateId;
        this.loadTemplate(templateId);
        this.updateTemplateSelection(templateId);
      });
    });

    // Select first template by default
    if (templates.length > 0) {
      this.updateTemplateSelection(templates[0].id);
    }
  }

  /**
   * Update template selection UI
   */
  updateTemplateSelection(templateId) {
    const templateGrid = document.getElementById("landingTemplateGrid");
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
    // Navigation controls
    this.initializeNavigationControls();

    // Hero section controls
    this.initializeHeroControls();

    // About section controls
    this.initializeAboutControls();

    // Lead form controls
    this.initializeLeadFormControls();

    // Footer controls
    this.initializeFooterControls();

    // Design controls
    this.initializeDesignControls();

    // Dynamic content controls
    this.initializeDynamicContentControls();

    // Action buttons
    this.initializeActionButtons();

    // Modal controls
    this.initializeModalControls();

    // Preview controls
    this.initializePreviewControls();
  }

  /**
   * Initialize navigation controls
   */
  initializeNavigationControls() {
    const navLogo = document.getElementById("navLogo");

    if (navLogo) {
      navLogo.addEventListener("input", (e) => {
        this.currentLandingData.structure.navigation.logo = e.target.value;
        this.updatePreview();
      });
    }

    // Add nav link button
    const addNavLinkBtn = document.getElementById("addNavLinkBtn");
    if (addNavLinkBtn) {
      addNavLinkBtn.addEventListener("click", () => this.addNavLink());
    }
  }

  /**
   * Initialize hero section controls
   */
  initializeHeroControls() {
    const controls = [
      "heroTitle",
      "heroSubtitle",
      "heroDescription",
      "heroCtaText",
      "heroCtaUrl",
      "heroSecondaryCtaText",
      "heroSecondaryCtaUrl",
      "heroImageUrl",
      "heroBackgroundInput",
    ];

    controls.forEach((controlId) => {
      const element = document.getElementById(controlId);
      if (element) {
        element.addEventListener("input", (e) => {
          const key = controlId.replace("hero", "").toLowerCase();
          if (key === "backgroundinput") {
            this.currentLandingData.structure.hero.backgroundValue =
              e.target.value;
          } else {
            this.currentLandingData.structure.hero[key] = e.target.value;
          }
          this.updatePreview();
        });
      }
    });

    // Background type radio buttons
    const backgroundTypeRadios = document.querySelectorAll(
      'input[name="heroBackgroundType"]'
    );
    backgroundTypeRadios.forEach((radio) => {
      radio.addEventListener("change", (e) => {
        this.currentLandingData.structure.hero.backgroundType = e.target.value;
        this.updatePreview();
      });
    });
  }

  /**
   * Initialize about section controls
   */
  initializeAboutControls() {
    const aboutTitle = document.getElementById("aboutTitle");
    const aboutDescription = document.getElementById("aboutDescription");
    const aboutImageUrl = document.getElementById("aboutImageUrl");

    if (aboutTitle) {
      aboutTitle.addEventListener("input", (e) => {
        this.currentLandingData.structure.about.title = e.target.value;
        this.updatePreview();
      });
    }

    if (aboutDescription) {
      aboutDescription.addEventListener("input", (e) => {
        this.currentLandingData.structure.about.description = e.target.value;
        this.updatePreview();
      });
    }

    if (aboutImageUrl) {
      aboutImageUrl.addEventListener("input", (e) => {
        this.currentLandingData.structure.about.imageUrl = e.target.value;
        this.updatePreview();
      });
    }

    // Add stat button
    const addStatBtn = document.getElementById("addStatBtn");
    if (addStatBtn) {
      addStatBtn.addEventListener("click", () => this.addStat());
    }
  }

  /**
   * Initialize lead form controls
   */
  initializeLeadFormControls() {
    const leadFormEnabled = document.getElementById("leadFormEnabled");
    const leadFormConfig = document.getElementById("leadFormConfig");

    if (leadFormEnabled) {
      leadFormEnabled.addEventListener("change", (e) => {
        this.currentLandingData.structure.leadForm.enabled = e.target.checked;
        if (leadFormConfig) {
          leadFormConfig.style.display = e.target.checked ? "block" : "none";
        }
        this.updatePreview();
      });
    }

    const formControls = [
      "leadFormTitle",
      "leadFormDescription",
      "leadFormPosition",
      "leadFormSubmitText",
      "leadFormSuccessMessage",
      "leadFormPrivacyText",
    ];

    formControls.forEach((controlId) => {
      const element = document.getElementById(controlId);
      if (element) {
        element.addEventListener("input", (e) => {
          const key = controlId.replace("leadForm", "").toLowerCase();
          this.currentLandingData.structure.leadForm[key] = e.target.value;
          this.updatePreview();
        });

        if (element.tagName === "SELECT") {
          element.addEventListener("change", (e) => {
            const key = controlId.replace("leadForm", "").toLowerCase();
            this.currentLandingData.structure.leadForm[key] = e.target.value;
            this.updatePreview();
          });
        }
      }
    });

    // Add form field button
    const addFormFieldBtn = document.getElementById("addFormFieldBtn");
    if (addFormFieldBtn) {
      addFormFieldBtn.addEventListener("click", () => this.addFormField());
    }
  }

  /**
   * Initialize footer controls
   */
  initializeFooterControls() {
    const footerCompany = document.getElementById("footerCompany");
    const footerDescription = document.getElementById("footerDescription");

    if (footerCompany) {
      footerCompany.addEventListener("input", (e) => {
        this.currentLandingData.structure.footer.company = e.target.value;
        this.updatePreview();
      });
    }

    if (footerDescription) {
      footerDescription.addEventListener("input", (e) => {
        this.currentLandingData.structure.footer.description = e.target.value;
        this.updatePreview();
      });
    }

    // Add footer link button
    const addFooterLinkBtn = document.getElementById("addFooterLinkBtn");
    if (addFooterLinkBtn) {
      addFooterLinkBtn.addEventListener("click", () => this.addFooterLink());
    }

    // Add social link button
    const addSocialLinkBtn = document.getElementById("addSocialLinkBtn");
    if (addSocialLinkBtn) {
      addSocialLinkBtn.addEventListener("click", () => this.addSocialLink());
    }
  }

  /**
   * Initialize design controls
   */
  initializeDesignControls() {
    // Color controls
    this.initializeColorControl(
      "primaryColor",
      "primaryColorHex",
      "primaryColor"
    );
    this.initializeColorControl(
      "secondaryColor",
      "secondaryColorHex",
      "secondaryColor"
    );
    this.initializeColorControl("textColor", "textColorHex", "textColor");
    this.initializeColorControl(
      "headingColor",
      "headingColorHex",
      "headingColor"
    );

    // Font controls
    const fontFamily = document.getElementById("fontFamily");
    const headingFontFamily = document.getElementById("headingFontFamily");

    if (fontFamily) {
      fontFamily.addEventListener("change", (e) => {
        this.currentLandingData.config.fontFamily = e.target.value;
        this.updatePreview();
      });
    }

    if (headingFontFamily) {
      headingFontFamily.addEventListener("change", (e) => {
        this.currentLandingData.config.headingFontFamily = e.target.value;
        this.updatePreview();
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
        this.currentLandingData.config[configKey] = color;
        this.updatePreview();
      });

      // Hex input change
      hexInput.addEventListener("input", (e) => {
        const color = e.target.value;
        if (this.isValidHexColor(color)) {
          colorInput.value = color;
          this.currentLandingData.config[configKey] = color;
          this.updatePreview();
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
   * Initialize dynamic content controls
   */
  initializeDynamicContentControls() {
    // Add feature button
    const addFeatureBtn = document.getElementById("addFeatureBtn");
    if (addFeatureBtn) {
      addFeatureBtn.addEventListener("click", () => this.addFeature());
    }

    // Add testimonial button
    const addTestimonialBtn = document.getElementById("addTestimonialBtn");
    if (addTestimonialBtn) {
      addTestimonialBtn.addEventListener("click", () => this.addTestimonial());
    }
  }

  /**
   * Initialize action buttons
   */
  initializeActionButtons() {
    const saveBtn = document.getElementById("saveLandingBtn");
    const loadBtn = document.getElementById("loadLandingBtn");
    const exportBtn = document.getElementById("exportLandingBtn");
    const previewBtn = document.getElementById("previewLandingBtn");

    if (saveBtn) {
      saveBtn.addEventListener("click", () => this.showSaveModal());
    }

    if (loadBtn) {
      loadBtn.addEventListener("click", () => this.showLoadModal());
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportLandingPage());
    }

    if (previewBtn) {
      previewBtn.addEventListener("click", () => this.openLandingPreview());
    }
  }

  /**
   * Initialize preview controls
   */
  initializePreviewControls() {
    const resetBtn = document.getElementById("resetLandingBtn");
    const toggleDeviceBtn = document.getElementById("toggleDeviceBtn");
    const openFullPreviewBtn = document.getElementById("openFullPreviewBtn");

    if (resetBtn) {
      resetBtn.addEventListener("click", () => this.resetLandingPage());
    }

    if (toggleDeviceBtn) {
      toggleDeviceBtn.addEventListener("click", () => this.toggleMobileView());
    }

    if (openFullPreviewBtn) {
      openFullPreviewBtn.addEventListener("click", () =>
        this.openLandingPreview()
      );
    }
  }

  /**
   * Initialize modal controls
   */
  initializeModalControls() {
    // Feature editor modal
    const featureForm = document.getElementById("featureEditorForm");
    const closeFeatureModal = document.getElementById("closeFeatureModal");
    const cancelFeatureBtn = document.getElementById("cancelFeatureBtn");
    const deleteFeatureBtn = document.getElementById("deleteFeatureBtn");

    if (featureForm) {
      featureForm.addEventListener("submit", (e) => this.handleFeatureSave(e));
    }

    if (closeFeatureModal) {
      closeFeatureModal.addEventListener("click", () =>
        this.hideFeatureModal()
      );
    }

    if (cancelFeatureBtn) {
      cancelFeatureBtn.addEventListener("click", () => this.hideFeatureModal());
    }

    if (deleteFeatureBtn) {
      deleteFeatureBtn.addEventListener("click", () =>
        this.deleteCurrentItem()
      );
    }

    // Form field editor modal
    const formFieldForm = document.getElementById("formFieldEditorForm");
    const closeFormFieldModal = document.getElementById("closeFormFieldModal");
    const cancelFormFieldBtn = document.getElementById("cancelFormFieldBtn");
    const deleteFormFieldBtn = document.getElementById("deleteFormFieldBtn");
    const fieldType = document.getElementById("fieldType");
    const addFieldOptionBtn = document.getElementById("addFieldOptionBtn");

    if (formFieldForm) {
      formFieldForm.addEventListener("submit", (e) =>
        this.handleFormFieldSave(e)
      );
    }

    if (closeFormFieldModal) {
      closeFormFieldModal.addEventListener("click", () =>
        this.hideFormFieldModal()
      );
    }

    if (cancelFormFieldBtn) {
      cancelFormFieldBtn.addEventListener("click", () =>
        this.hideFormFieldModal()
      );
    }

    if (deleteFormFieldBtn) {
      deleteFormFieldBtn.addEventListener("click", () =>
        this.deleteCurrentItem()
      );
    }

    if (fieldType) {
      fieldType.addEventListener("change", () =>
        this.updateFormFieldControls()
      );
    }

    if (addFieldOptionBtn) {
      addFieldOptionBtn.addEventListener("click", () => this.addFieldOption());
    }

    // Save landing page modal
    const saveLandingForm = document.getElementById("saveLandingForm");
    const closeSaveLandingModal = document.getElementById(
      "closeSaveLandingModal"
    );
    const cancelSaveLandingBtn = document.getElementById(
      "cancelSaveLandingBtn"
    );

    if (saveLandingForm) {
      saveLandingForm.addEventListener("submit", (e) =>
        this.handleSaveLanding(e)
      );
    }

    if (closeSaveLandingModal) {
      closeSaveLandingModal.addEventListener("click", () =>
        this.hideSaveModal()
      );
    }

    if (cancelSaveLandingBtn) {
      cancelSaveLandingBtn.addEventListener("click", () =>
        this.hideSaveModal()
      );
    }

    // Load landing page modal
    const closeLoadLandingModal = document.getElementById(
      "closeLoadLandingModal"
    );
    if (closeLoadLandingModal) {
      closeLoadLandingModal.addEventListener("click", () =>
        this.hideLoadModal()
      );
    }

    // Modal background clicks
    document
      .getElementById("featureEditorModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "featureEditorModal") this.hideFeatureModal();
      });

    document
      .getElementById("formFieldEditorModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "formFieldEditorModal") this.hideFormFieldModal();
      });

    document
      .getElementById("saveLandingModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "saveLandingModal") this.hideSaveModal();
      });

    document
      .getElementById("loadLandingModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "loadLandingModal") this.hideLoadModal();
      });
  }

  /**
   * Update form controls with current landing data
   */
  updateFormControls() {
    if (!this.currentLandingData) return;

    const { structure, config } = this.currentLandingData;

    // Navigation controls
    this.updateInputValue("navLogo", structure.navigation.logo);

    // Hero controls
    this.updateInputValue("heroTitle", structure.hero.title);
    this.updateInputValue("heroSubtitle", structure.hero.subtitle);
    this.updateInputValue("heroDescription", structure.hero.description);
    this.updateInputValue("heroCtaText", structure.hero.ctaText);
    this.updateInputValue("heroCtaUrl", structure.hero.ctaUrl);
    this.updateInputValue(
      "heroSecondaryCtaText",
      structure.hero.secondaryCtaText
    );
    this.updateInputValue(
      "heroSecondaryCtaUrl",
      structure.hero.secondaryCtaUrl
    );
    this.updateInputValue("heroImageUrl", structure.hero.imageUrl);
    this.updateInputValue(
      "heroBackgroundInput",
      structure.hero.backgroundValue
    );

    // Background type
    const backgroundRadio = document.querySelector(
      `input[name="heroBackgroundType"][value="${structure.hero.backgroundType}"]`
    );
    if (backgroundRadio) {
      backgroundRadio.checked = true;
    }

    // About controls
    this.updateInputValue("aboutTitle", structure.about.title);
    this.updateInputValue("aboutDescription", structure.about.description);
    this.updateInputValue("aboutImageUrl", structure.about.imageUrl);

    // Lead form controls
    const leadFormEnabled = document.getElementById("leadFormEnabled");
    if (leadFormEnabled) {
      leadFormEnabled.checked = structure.leadForm.enabled;
      const leadFormConfig = document.getElementById("leadFormConfig");
      if (leadFormConfig) {
        leadFormConfig.style.display = structure.leadForm.enabled
          ? "block"
          : "none";
      }
    }

    this.updateInputValue("leadFormTitle", structure.leadForm.title);
    this.updateInputValue(
      "leadFormDescription",
      structure.leadForm.description
    );
    this.updateInputValue("leadFormPosition", structure.leadForm.position);
    this.updateInputValue("leadFormSubmitText", structure.leadForm.submitText);
    this.updateInputValue(
      "leadFormSuccessMessage",
      structure.leadForm.successMessage
    );
    this.updateInputValue(
      "leadFormPrivacyText",
      structure.leadForm.privacyText
    );

    // Footer controls
    this.updateInputValue("footerCompany", structure.footer.company);
    this.updateInputValue("footerDescription", structure.footer.description);

    // Design controls
    this.updateColorControls("primaryColor", config.primaryColor);
    this.updateColorControls("secondaryColor", config.secondaryColor);
    this.updateColorControls("textColor", config.textColor);
    this.updateColorControls("headingColor", config.headingColor);
    this.updateInputValue("fontFamily", config.fontFamily);
    this.updateInputValue("headingFontFamily", config.headingFontFamily);
  }

  /**
   * Update input value
   */
  updateInputValue(elementId, value) {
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
   * Update dynamic content displays
   */
  updateDynamicContent() {
    this.updateNavigationLinks();
    this.updateFeatures();
    this.updateStats();
    this.updateTestimonials();
    this.updateFormFields();
    this.updateFooterLinks();
    this.updateSocialLinks();
  }

  /**
   * Update navigation links display
   */
  updateNavigationLinks() {
    const container = document.getElementById("navLinksContainer");
    if (!container || !this.currentLandingData) return;

    const links = this.currentLandingData.structure.navigation.links;

    container.innerHTML = links
      .map(
        (link, index) => `
      <div class="dynamic-item">
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${link.text}</div>
          <div class="dynamic-item-subtitle">${link.url}</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs edit-nav-link-btn" data-index="${index}">✏️</button>
          <button class="btn btn-danger btn-xs delete-nav-link-btn" data-index="${index}">🗑️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachNavigationEventListeners();
  }

  /**
   * Update features display
   */
  updateFeatures() {
    const container = document.getElementById("featuresContainer");
    if (!container || !this.currentLandingData) return;

    const features = this.currentLandingData.structure.features;

    if (features.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">✨</div>
          <p>No features yet. Add your first feature!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = features
      .map(
        (feature, index) => `
      <div class="dynamic-item feature-item" data-index="${index}">
        <div class="dynamic-item-icon">${feature.icon}</div>
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${feature.title}</div>
          <div class="dynamic-item-subtitle">${feature.description.substring(
            0,
            50
          )}...</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs move-up-btn" data-index="${index}" ${
          index === 0 ? "disabled" : ""
        }>⬆️</button>
          <button class="btn btn-secondary btn-xs move-down-btn" data-index="${index}" ${
          index === features.length - 1 ? "disabled" : ""
        }>⬇️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachFeatureEventListeners();
  }

  /**
   * Update stats display
   */
  updateStats() {
    const container = document.getElementById("statsContainer");
    if (!container || !this.currentLandingData) return;

    const stats = this.currentLandingData.structure.about.stats;

    container.innerHTML = stats
      .map(
        (stat, index) => `
      <div class="dynamic-item">
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${stat.number}</div>
          <div class="dynamic-item-subtitle">${stat.label}</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs edit-stat-btn" data-index="${index}">✏️</button>
          <button class="btn btn-danger btn-xs delete-stat-btn" data-index="${index}">🗑️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachStatEventListeners();
  }

  /**
   * Update testimonials display
   */
  updateTestimonials() {
    const container = document.getElementById("testimonialsContainer");
    if (!container || !this.currentLandingData) return;

    const testimonials = this.currentLandingData.structure.testimonials;

    if (testimonials.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">💬</div>
          <p>No testimonials yet. Add your first testimonial!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = testimonials
      .map(
        (testimonial, index) => `
      <div class="dynamic-item testimonial-item" data-index="${index}">
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${testimonial.author}</div>
          <div class="dynamic-item-subtitle">"${testimonial.quote.substring(
            0,
            50
          )}..."</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs move-up-btn" data-index="${index}" ${
          index === 0 ? "disabled" : ""
        }>⬆️</button>
          <button class="btn btn-secondary btn-xs move-down-btn" data-index="${index}" ${
          index === testimonials.length - 1 ? "disabled" : ""
        }>⬇️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachTestimonialEventListeners();
  }

  /**
   * Update form fields display
   */
  updateFormFields() {
    const container = document.getElementById("formFieldsContainer");
    if (!container || !this.currentLandingData) return;

    const fields = this.currentLandingData.structure.leadForm.fields;

    if (fields.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <p>No form fields yet. Add your first field!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = fields
      .map(
        (field, index) => `
      <div class="dynamic-item form-field-item" data-index="${index}">
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">
            ${field.label}
            ${
              field.required
                ? '<span class="field-required-badge">*</span>'
                : ""
            }
          </div>
          <div class="dynamic-item-subtitle">
            <span class="field-type-badge">${field.type}</span>
            ${field.placeholder}
          </div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs move-up-btn" data-index="${index}" ${
          index === 0 ? "disabled" : ""
        }>⬆️</button>
          <button class="btn btn-secondary btn-xs move-down-btn" data-index="${index}" ${
          index === fields.length - 1 ? "disabled" : ""
        }>⬇️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachFormFieldEventListeners();
  }

  /**
   * Update footer links display
   */
  updateFooterLinks() {
    const container = document.getElementById("footerLinksContainer");
    if (!container || !this.currentLandingData) return;

    const links = this.currentLandingData.structure.footer.links;

    container.innerHTML = links
      .map(
        (link, index) => `
      <div class="dynamic-item">
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${link.text}</div>
          <div class="dynamic-item-subtitle">${link.url}</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs edit-footer-link-btn" data-index="${index}">✏️</button>
          <button class="btn btn-danger btn-xs delete-footer-link-btn" data-index="${index}">🗑️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachFooterLinkEventListeners();
  }

  /**
   * Update social links display
   */
  updateSocialLinks() {
    const container = document.getElementById("socialLinksContainer");
    if (!container || !this.currentLandingData) return;

    const links = this.currentLandingData.structure.footer.socialLinks;

    container.innerHTML = links
      .map(
        (link, index) => `
      <div class="dynamic-item">
        <div class="dynamic-item-icon">${link.icon}</div>
        <div class="dynamic-item-content">
          <div class="dynamic-item-title">${link.platform}</div>
          <div class="dynamic-item-subtitle">${link.url}</div>
        </div>
        <div class="dynamic-item-actions">
          <button class="btn btn-secondary btn-xs edit-social-link-btn" data-index="${index}">✏️</button>
          <button class="btn btn-danger btn-xs delete-social-link-btn" data-index="${index}">🗑️</button>
        </div>
      </div>
    `
      )
      .join("");

    this.attachSocialLinkEventListeners();
  }

  /**
   * Add new feature
   */
  addFeature() {
    const newFeature = {
      icon: "⭐",
      title: "New Feature",
      description: "Add your feature description here...",
    };

    this.currentLandingData.structure.features.push(newFeature);
    this.updateFeatures();
    this.updatePreview();

    // Open editor for new feature
    this.editFeature(this.currentLandingData.structure.features.length - 1);
  }

  /**
   * Edit feature
   */
  editFeature(index) {
    if (index < 0 || index >= this.currentLandingData.structure.features.length)
      return;

    this.editingItemIndex = index;
    this.editingItemType = "feature";
    const feature = this.currentLandingData.structure.features[index];

    // Populate form
    this.updateInputValue("featureIcon", feature.icon);
    this.updateInputValue("featureTitle", feature.title);
    this.updateInputValue("featureDescription", feature.description);

    // Show modal
    this.showFeatureModal();
  }

  /**
   * Show feature modal
   */
  showFeatureModal() {
    const modal = document.getElementById("featureEditorModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on title input
      const titleInput = document.getElementById("featureTitle");
      if (titleInput) {
        setTimeout(() => titleInput.focus(), 100);
      }
    }
  }

  /**
   * Hide feature modal
   */
  hideFeatureModal() {
    const modal = document.getElementById("featureEditorModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
      this.editingItemIndex = -1;
      this.editingItemType = null;
    }
  }

  /**
   * Handle feature save
   */
  handleFeatureSave(event) {
    event.preventDefault();

    if (this.editingItemIndex < 0 || this.editingItemType !== "feature") return;

    const formData = new FormData(event.target);
    const featureData = {
      icon: document.getElementById("featureIcon").value,
      title: document.getElementById("featureTitle").value,
      description: document.getElementById("featureDescription").value,
    };

    // Update feature
    this.currentLandingData.structure.features[this.editingItemIndex] =
      featureData;

    // Update UI
    this.updateFeatures();
    this.updatePreview();
    this.hideFeatureModal();
  }

  /**
   * Attach feature event listeners
   */
  attachFeatureEventListeners() {
    // Edit feature (click on item)
    document.querySelectorAll(".feature-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const index = parseInt(item.dataset.index);
          this.editFeature(index);
        }
      });
    });

    // Move up buttons
    document
      .querySelectorAll(".features-container .move-up-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveFeatureUp(index);
        });
      });

    // Move down buttons
    document
      .querySelectorAll(".features-container .move-down-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveFeatureDown(index);
        });
      });
  }

  /**
   * Move feature up
   */
  moveFeatureUp(index) {
    if (index <= 0) return;

    const features = this.currentLandingData.structure.features;
    [features[index - 1], features[index]] = [
      features[index],
      features[index - 1],
    ];

    this.updateFeatures();
    this.updatePreview();
  }

  /**
   * Move feature down
   */
  moveFeatureDown(index) {
    const features = this.currentLandingData.structure.features;
    if (index >= features.length - 1) return;

    [features[index], features[index + 1]] = [
      features[index + 1],
      features[index],
    ];

    this.updateFeatures();
    this.updatePreview();
  }

  /**
   * Update preview
   */
  updatePreview() {
    if (!this.currentLandingData) return;

    const preview = document.getElementById("landingPreview");
    if (!preview) return;

    try {
      const landingHTML = landingTemplates.generateLandingPageHTML(
        this.currentTemplate,
        this.currentLandingData
      );

      // Create an iframe for the landing page preview
      preview.innerHTML = `
        <iframe 
          srcdoc="${this.escapeHTML(landingHTML)}" 
          style="width: 100%; min-height: 600px; border: none; background: white;"
          onload="this.style.height = Math.max(600, this.contentWindow.document.body.scrollHeight) + 'px'"
        ></iframe>
      `;
    } catch (error) {
      console.error("Error generating landing page preview:", error);
      preview.innerHTML = `
        <div class="error-state" style="padding: 40px; text-align: center; color: var(--danger-color);">
          <h3>Preview Error</h3>
          <p>There was an error generating the landing page preview. Please check your content and try again.</p>
        </div>
      `;
    }
  }

  /**
   * Toggle mobile view
   */
  toggleMobileView() {
    this.isMobileView = !this.isMobileView;
    const preview = document.getElementById("landingPreview");
    const toggleBtn = document.getElementById("toggleDeviceBtn");
    const deviceIndicator = document.getElementById("previewDevice");

    if (preview && toggleBtn) {
      preview.classList.toggle("mobile-view", this.isMobileView);
      toggleBtn.textContent = this.isMobileView
        ? "💻 Desktop View"
        : "📱 Mobile View";
      if (deviceIndicator) {
        deviceIndicator.textContent = this.isMobileView ? "Mobile" : "Desktop";
      }
    }
  }

  /**
   * Reset landing page to template defaults
   */
  resetLandingPage() {
    if (
      confirm(
        "Are you sure you want to reset the landing page to template defaults? All changes will be lost."
      )
    ) {
      this.loadTemplate(this.currentLandingData.templateId);
    }
  }

  /**
   * Show save modal
   */
  showSaveModal() {
    const modal = document.getElementById("saveLandingModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on name input
      const nameInput = document.getElementById("landingName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 100);
      }
    }
  }

  /**
   * Hide save modal
   */
  hideSaveModal() {
    const modal = document.getElementById("saveLandingModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";

      // Clear form
      const form = document.getElementById("saveLandingForm");
      if (form) {
        form.reset();
        validationManager.clearFormErrors("saveLandingForm");
      }
    }
  }

  /**
   * Handle save landing page
   */
  async handleSaveLanding(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const landingData = {
      name: formData.get("landingName"),
      description: formData.get("landingDescription"),
      templateId: this.currentLandingData.templateId,
      config: { ...this.currentLandingData.config },
      layout: { ...this.currentLandingData.layout },
      structure: JSON.parse(JSON.stringify(this.currentLandingData.structure)),
      createdAt: new Date().toISOString(),
    };

    // Validate
    const validation = this.validateLandingData(landingData);
    if (!validation.isValid) {
      validationManager.displayValidationErrors(
        "saveLandingErrors",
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
      // Save landing page
      const result = storageManager.saveLandingPage(landingData);

      if (result.success) {
        // Update local data
        this.loadSavedLandings();

        // Add activity
        if (window.dashboardManager) {
          dashboardManager.addActivity(
            "landing",
            "Landing Page Saved",
            `Saved landing page: ${landingData.name}`
          );
        }

        // Hide modal
        this.hideSaveModal();

        // Show success message
        this.showSuccessMessage("Landing page saved successfully!");
      } else {
        validationManager.displayValidationErrors("saveLandingErrors", [
          result.message || "Failed to save landing page",
        ]);
      }
    } catch (error) {
      console.error("Error saving landing page:", error);
      validationManager.displayValidationErrors("saveLandingErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  /**
   * Validate landing page data
   */
  validateLandingData(data) {
    const errors = [];

    // Validate name
    const nameValidation = validationManager.validateLength(
      data.name,
      1,
      50,
      "Landing page name"
    );
    if (!nameValidation.isValid) {
      errors.push(...nameValidation.errors);
    }

    // Validate description
    if (data.description && data.description.length > 200) {
      errors.push("Description must not exceed 200 characters");
    }

    // Validate landing page structure
    const structureValidation = landingTemplates.validateLandingPageStructure(
      data.structure
    );
    if (!structureValidation.isValid) {
      errors.push(...structureValidation.errors);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Export landing page as HTML
   */
  exportLandingPage() {
    if (!this.currentLandingData) return;

    try {
      const landingHTML = landingTemplates.generateLandingPageHTML(
        this.currentTemplate,
        this.currentLandingData
      );

      // Create and download file
      const blob = new Blob([landingHTML], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `landing-page-${Date.now()}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "landing",
          "Landing Page Exported",
          "Exported landing page as HTML file"
        );
      }

      this.showSuccessMessage("Landing page exported successfully!");
    } catch (error) {
      console.error("Error exporting landing page:", error);
      this.showSuccessMessage("Error exporting landing page", "error");
    }
  }

  /**
   * Open landing page preview in new window
   */
  openLandingPreview() {
    if (!this.currentLandingData) return;

    try {
      const landingHTML = landingTemplates.generateLandingPageHTML(
        this.currentTemplate,
        this.currentLandingData
      );
      const previewWindow = window.open(
        "",
        "_blank",
        "width=1200,height=800,scrollbars=yes"
      );
      previewWindow.document.open();
      previewWindow.document.write(landingHTML);
      previewWindow.document.close();
    } catch (error) {
      console.error("Error opening preview:", error);
      this.showSuccessMessage("Error opening landing page preview", "error");
    }
  }

  /**
   * Validate hex color
   */
  isValidHexColor(hex) {
    return /^#[0-9A-F]{6}$/i.test(hex);
  }

  /**
   * Escape HTML for iframe srcdoc
   */
  escapeHTML(html) {
    return html.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /**
   * Show success message
   */
  showSuccessMessage(message, type = "success") {
    // Create temporary notification
    const notification = document.createElement("div");
    notification.className = `alert alert-${type}`;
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

  // Additional methods for nav links, stats, testimonials, form fields, footer links, social links
  // These methods follow similar patterns to the feature methods above

  /**
   * Add navigation link
   */
  addNavLink() {
    const text = prompt("Link text:");
    const url = prompt("Link URL:");
    if (text && url) {
      this.currentLandingData.structure.navigation.links.push({ text, url });
      this.updateNavigationLinks();
      this.updatePreview();
    }
  }

  /**
   * Attach navigation event listeners
   */
  attachNavigationEventListeners() {
    document.querySelectorAll(".edit-nav-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.editNavLink(index);
      });
    });

    document.querySelectorAll(".delete-nav-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.deleteNavLink(index);
      });
    });
  }

  /**
   * Edit navigation link
   */
  editNavLink(index) {
    const link = this.currentLandingData.structure.navigation.links[index];
    const newText = prompt("Link text:", link.text);
    const newUrl = prompt("Link URL:", link.url);
    if (newText !== null && newUrl !== null) {
      this.currentLandingData.structure.navigation.links[index] = {
        text: newText,
        url: newUrl,
      };
      this.updateNavigationLinks();
      this.updatePreview();
    }
  }

  /**
   * Delete navigation link
   */
  deleteNavLink(index) {
    if (confirm("Are you sure you want to delete this navigation link?")) {
      this.currentLandingData.structure.navigation.links.splice(index, 1);
      this.updateNavigationLinks();
      this.updatePreview();
    }
  }

  /**
   * Add statistic
   */
  addStat() {
    const number = prompt("Statistic number (e.g., 10K+):");
    const label = prompt("Statistic label:");
    if (number && label) {
      this.currentLandingData.structure.about.stats.push({ number, label });
      this.updateStats();
      this.updatePreview();
    }
  }

  /**
   * Attach stat event listeners
   */
  attachStatEventListeners() {
    document.querySelectorAll(".edit-stat-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.editStat(index);
      });
    });

    document.querySelectorAll(".delete-stat-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.deleteStat(index);
      });
    });
  }

  /**
   * Edit statistic
   */
  editStat(index) {
    const stat = this.currentLandingData.structure.about.stats[index];
    const newNumber = prompt("Statistic number:", stat.number);
    const newLabel = prompt("Statistic label:", stat.label);
    if (newNumber !== null && newLabel !== null) {
      this.currentLandingData.structure.about.stats[index] = {
        number: newNumber,
        label: newLabel,
      };
      this.updateStats();
      this.updatePreview();
    }
  }

  /**
   * Delete statistic
   */
  deleteStat(index) {
    if (confirm("Are you sure you want to delete this statistic?")) {
      this.currentLandingData.structure.about.stats.splice(index, 1);
      this.updateStats();
      this.updatePreview();
    }
  }

  /**
   * Add testimonial
   */
  addTestimonial() {
    const quote = prompt("Testimonial quote:");
    const author = prompt("Author name:");
    const position = prompt("Author position:");
    if (quote && author && position) {
      this.currentLandingData.structure.testimonials.push({
        quote,
        author,
        position,
        avatar: "",
      });
      this.updateTestimonials();
      this.updatePreview();
    }
  }

  /**
   * Attach testimonial event listeners
   */
  attachTestimonialEventListeners() {
    // Edit testimonial (click on item)
    document.querySelectorAll(".testimonial-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const index = parseInt(item.dataset.index);
          this.editTestimonial(index);
        }
      });
    });

    // Move up buttons
    document
      .querySelectorAll(".testimonials-container .move-up-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveTestimonialUp(index);
        });
      });

    // Move down buttons
    document
      .querySelectorAll(".testimonials-container .move-down-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveTestimonialDown(index);
        });
      });
  }

  /**
   * Edit testimonial
   */
  editTestimonial(index) {
    const testimonial = this.currentLandingData.structure.testimonials[index];
    const newQuote = prompt("Testimonial quote:", testimonial.quote);
    const newAuthor = prompt("Author name:", testimonial.author);
    const newPosition = prompt("Author position:", testimonial.position);
    if (newQuote !== null && newAuthor !== null && newPosition !== null) {
      this.currentLandingData.structure.testimonials[index] = {
        quote: newQuote,
        author: newAuthor,
        position: newPosition,
        avatar: testimonial.avatar,
      };
      this.updateTestimonials();
      this.updatePreview();
    }
  }

  /**
   * Move testimonial up
   */
  moveTestimonialUp(index) {
    if (index <= 0) return;

    const testimonials = this.currentLandingData.structure.testimonials;
    [testimonials[index - 1], testimonials[index]] = [
      testimonials[index],
      testimonials[index - 1],
    ];

    this.updateTestimonials();
    this.updatePreview();
  }

  /**
   * Move testimonial down
   */
  moveTestimonialDown(index) {
    const testimonials = this.currentLandingData.structure.testimonials;
    if (index >= testimonials.length - 1) return;

    [testimonials[index], testimonials[index + 1]] = [
      testimonials[index + 1],
      testimonials[index],
    ];

    this.updateTestimonials();
    this.updatePreview();
  }

  /**
   * Add form field
   */
  addFormField() {
    const newField = {
      type: "text",
      name: "newField",
      label: "New Field",
      placeholder: "Enter value",
      required: false,
    };

    this.currentLandingData.structure.leadForm.fields.push(newField);
    this.updateFormFields();
    this.updatePreview();

    // Open editor for new field
    this.editFormField(
      this.currentLandingData.structure.leadForm.fields.length - 1
    );
  }

  /**
   * Edit form field
   */
  editFormField(index) {
    if (
      index < 0 ||
      index >= this.currentLandingData.structure.leadForm.fields.length
    )
      return;

    this.editingItemIndex = index;
    this.editingItemType = "formField";
    const field = this.currentLandingData.structure.leadForm.fields[index];

    // Populate form
    this.updateInputValue("fieldType", field.type);
    this.updateInputValue("fieldName", field.name);
    this.updateInputValue("fieldLabel", field.label);
    this.updateInputValue("fieldPlaceholder", field.placeholder);
    document.getElementById("fieldRequired").checked = field.required;

    // Update form controls
    this.updateFormFieldControls();

    // Show modal
    this.showFormFieldModal();
  }

  /**
   * Show form field modal
   */
  showFormFieldModal() {
    const modal = document.getElementById("formFieldEditorModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  }

  /**
   * Hide form field modal
   */
  hideFormFieldModal() {
    const modal = document.getElementById("formFieldEditorModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
      this.editingItemIndex = -1;
      this.editingItemType = null;
    }
  }

  /**
   * Update form field controls based on type
   */
  updateFormFieldControls() {
    const fieldType = document.getElementById("fieldType")?.value;
    const optionsGroup = document.getElementById("fieldOptionsGroup");

    if (optionsGroup) {
      optionsGroup.style.display = fieldType === "select" ? "block" : "none";
    }

    if (fieldType === "select" && this.editingItemIndex >= 0) {
      this.updateFieldOptions();
    }
  }

  /**
   * Update field options display
   */
  updateFieldOptions() {
    const container = document.getElementById("fieldOptionsContainer");
    if (!container) return;

    const field =
      this.currentLandingData.structure.leadForm.fields[this.editingItemIndex];
    const options = field.options || [];

    container.innerHTML = options
      .map(
        (option, index) => `
      <div class="field-option-item">
        <input type="text" value="${option.text}" placeholder="Option text" data-type="text" data-index="${index}" />
        <input type="text" value="${option.value}" placeholder="Option value" data-type="value" data-index="${index}" />
        <button type="button" class="btn btn-danger btn-xs delete-option-btn" data-index="${index}">🗑️</button>
      </div>
    `
      )
      .join("");

    // Attach event listeners
    container.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", (e) => {
        const index = parseInt(e.target.dataset.index);
        const type = e.target.dataset.type;
        if (!field.options) field.options = [];
        if (!field.options[index])
          field.options[index] = { text: "", value: "" };
        field.options[index][type] = e.target.value;
      });
    });

    container.querySelectorAll(".delete-option-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.target.dataset.index);
        field.options.splice(index, 1);
        this.updateFieldOptions();
      });
    });
  }

  /**
   * Add field option
   */
  addFieldOption() {
    if (this.editingItemIndex < 0) return;

    const field =
      this.currentLandingData.structure.leadForm.fields[this.editingItemIndex];
    if (!field.options) field.options = [];

    field.options.push({ text: "New Option", value: "new_option" });
    this.updateFieldOptions();
  }

  /**
   * Handle form field save
   */
  handleFormFieldSave(event) {
    event.preventDefault();

    if (this.editingItemIndex < 0 || this.editingItemType !== "formField")
      return;

    const fieldData = {
      type: document.getElementById("fieldType").value,
      name: document.getElementById("fieldName").value,
      label: document.getElementById("fieldLabel").value,
      placeholder: document.getElementById("fieldPlaceholder").value,
      required: document.getElementById("fieldRequired").checked,
    };

    // Add options for select fields
    const field =
      this.currentLandingData.structure.leadForm.fields[this.editingItemIndex];
    if (fieldData.type === "select" && field.options) {
      fieldData.options = field.options;
    }

    // Update field
    this.currentLandingData.structure.leadForm.fields[this.editingItemIndex] =
      fieldData;

    // Update UI
    this.updateFormFields();
    this.updatePreview();
    this.hideFormFieldModal();
  }

  /**
   * Attach form field event listeners
   */
  attachFormFieldEventListeners() {
    // Edit form field (click on item)
    document.querySelectorAll(".form-field-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const index = parseInt(item.dataset.index);
          this.editFormField(index);
        }
      });
    });

    // Move up buttons
    document
      .querySelectorAll(".form-fields-container .move-up-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveFormFieldUp(index);
        });
      });

    // Move down buttons
    document
      .querySelectorAll(".form-fields-container .move-down-btn")
      .forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const index = parseInt(e.target.dataset.index);
          this.moveFormFieldDown(index);
        });
      });
  }

  /**
   * Move form field up
   */
  moveFormFieldUp(index) {
    if (index <= 0) return;

    const fields = this.currentLandingData.structure.leadForm.fields;
    [fields[index - 1], fields[index]] = [fields[index], fields[index - 1]];

    this.updateFormFields();
    this.updatePreview();
  }

  /**
   * Move form field down
   */
  moveFormFieldDown(index) {
    const fields = this.currentLandingData.structure.leadForm.fields;
    if (index >= fields.length - 1) return;

    [fields[index], fields[index + 1]] = [fields[index + 1], fields[index]];

    this.updateFormFields();
    this.updatePreview();
  }

  /**
   * Delete current item (feature or form field)
   */
  deleteCurrentItem() {
    if (this.editingItemIndex < 0 || !this.editingItemType) return;

    let confirmed = false;
    let itemName = "";

    if (this.editingItemType === "feature") {
      itemName = "feature";
      confirmed = confirm("Are you sure you want to delete this feature?");
      if (confirmed) {
        this.currentLandingData.structure.features.splice(
          this.editingItemIndex,
          1
        );
        this.updateFeatures();
        this.hideFeatureModal();
      }
    } else if (this.editingItemType === "formField") {
      itemName = "form field";
      confirmed = confirm("Are you sure you want to delete this form field?");
      if (confirmed) {
        this.currentLandingData.structure.leadForm.fields.splice(
          this.editingItemIndex,
          1
        );
        this.updateFormFields();
        this.hideFormFieldModal();
      }
    }

    if (confirmed) {
      this.updatePreview();
    }
  }

  /**
   * Add footer link
   */
  addFooterLink() {
    const text = prompt("Link text:");
    const url = prompt("Link URL:");
    if (text && url) {
      this.currentLandingData.structure.footer.links.push({ text, url });
      this.updateFooterLinks();
      this.updatePreview();
    }
  }

  /**
   * Attach footer link event listeners
   */
  attachFooterLinkEventListeners() {
    document.querySelectorAll(".edit-footer-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.editFooterLink(index);
      });
    });

    document.querySelectorAll(".delete-footer-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.deleteFooterLink(index);
      });
    });
  }

  /**
   * Edit footer link
   */
  editFooterLink(index) {
    const link = this.currentLandingData.structure.footer.links[index];
    const newText = prompt("Link text:", link.text);
    const newUrl = prompt("Link URL:", link.url);
    if (newText !== null && newUrl !== null) {
      this.currentLandingData.structure.footer.links[index] = {
        text: newText,
        url: newUrl,
      };
      this.updateFooterLinks();
      this.updatePreview();
    }
  }

  /**
   * Delete footer link
   */
  deleteFooterLink(index) {
    if (confirm("Are you sure you want to delete this footer link?")) {
      this.currentLandingData.structure.footer.links.splice(index, 1);
      this.updateFooterLinks();
      this.updatePreview();
    }
  }

  /**
   * Add social link
   */
  addSocialLink() {
    const platform = prompt("Platform name (e.g., Twitter):");
    const url = prompt("Profile URL:");
    const icon = prompt("Icon emoji (e.g., 🐦):");
    if (platform && url && icon) {
      this.currentLandingData.structure.footer.socialLinks.push({
        platform,
        url,
        icon,
      });
      this.updateSocialLinks();
      this.updatePreview();
    }
  }

  /**
   * Attach social link event listeners
   */
  attachSocialLinkEventListeners() {
    document.querySelectorAll(".edit-social-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.editSocialLink(index);
      });
    });

    document.querySelectorAll(".delete-social-link-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.deleteSocialLink(index);
      });
    });
  }

  /**
   * Edit social link
   */
  editSocialLink(index) {
    const link = this.currentLandingData.structure.footer.socialLinks[index];
    const newPlatform = prompt("Platform name:", link.platform);
    const newUrl = prompt("Profile URL:", link.url);
    const newIcon = prompt("Icon emoji:", link.icon);
    if (newPlatform !== null && newUrl !== null && newIcon !== null) {
      this.currentLandingData.structure.footer.socialLinks[index] = {
        platform: newPlatform,
        url: newUrl,
        icon: newIcon,
      };
      this.updateSocialLinks();
      this.updatePreview();
    }
  }

  /**
   * Delete social link
   */
  deleteSocialLink(index) {
    if (confirm("Are you sure you want to delete this social link?")) {
      this.currentLandingData.structure.footer.socialLinks.splice(index, 1);
      this.updateSocialLinks();
      this.updatePreview();
    }
  }

  /**
   * Show load modal
   */
  showLoadModal() {
    const modal = document.getElementById("loadLandingModal");
    if (modal) {
      this.updateSavedLandingsList();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  }

  /**
   * Hide load modal
   */
  hideLoadModal() {
    const modal = document.getElementById("loadLandingModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  /**
   * Update saved landing pages list
   */
  updateSavedLandingsList() {
    const listContainer = document.getElementById("savedLandingsList");
    if (!listContainer) return;

    if (this.savedLandings.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🚀</div>
          <h3>No saved landing pages</h3>
          <p>Create and save landing pages to see them here</p>
        </div>
      `;
      return;
    }

    // Sort landing pages by date (newest first)
    const sortedLandings = [...this.savedLandings].sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt) -
        new Date(a.updatedAt || a.createdAt)
    );

    listContainer.innerHTML = sortedLandings
      .map((landing) => this.createSavedLandingHTML(landing))
      .join("");

    // Attach event listeners
    this.attachSavedLandingEventListeners();
  }

  /**
   * Create HTML for saved landing page item
   */
  createSavedLandingHTML(landing) {
    const date = new Date(
      landing.updatedAt || landing.createdAt
    ).toLocaleDateString();
    const template = landingTemplates.getTemplate(landing.templateId);
    const templateName = template ? template.name : "Unknown";

    return `
      <div class="saved-landing-item" data-landing-id="${landing.id}">
        <div class="landing-thumbnail">🚀</div>
        <div class="landing-info">
          <h4>${landing.name}</h4>
          <p>${landing.description || "No description"}</p>
          <div class="landing-meta">
            <span class="landing-tag">${templateName}</span>
            <span class="landing-tag">${
              landing.structure.features.length
            } features</span>
            <span class="landing-tag">${date}</span>
          </div>
        </div>
        <div class="landing-actions">
          <button class="btn btn-primary btn-sm load-landing-btn" data-id="${
            landing.id
          }">
            Load
          </button>
          <button class="btn btn-danger btn-sm delete-landing-btn" data-id="${
            landing.id
          }">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Attach event listeners for saved landing items
   */
  attachSavedLandingEventListeners() {
    // Load landing buttons
    document.querySelectorAll(".load-landing-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const landingId = parseInt(e.target.dataset.id);
        this.loadLanding(landingId);
      });
    });

    // Delete landing buttons
    document.querySelectorAll(".delete-landing-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const landingId = parseInt(e.target.dataset.id);
        this.deleteSavedLanding(landingId);
      });
    });

    // Click on landing item to load
    document.querySelectorAll(".saved-landing-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const landingId = parseInt(item.dataset.landingId);
          this.loadLanding(landingId);
        }
      });
    });
  }

  /**
   * Load landing page
   */
  loadLanding(landingId) {
    const landing = this.savedLandings.find((l) => l.id === landingId);
    if (!landing) return;

    // Load landing data
    this.currentLandingData = {
      templateId: landing.templateId,
      config: { ...landing.config },
      layout: { ...landing.layout },
      structure: JSON.parse(JSON.stringify(landing.structure)),
    };

    // Update template
    this.currentTemplate = landingTemplates.getTemplate(landing.templateId);

    // Update UI
    this.updateTemplateSelection(landing.templateId);
    this.updateFormControls();
    this.updateDynamicContent();
    this.updatePreview();

    // Hide modal
    this.hideLoadModal();

    // Add activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "landing",
        "Landing Page Loaded",
        `Loaded landing page: ${landing.name}`
      );
    }

    this.showSuccessMessage(
      `Landing page "${landing.name}" loaded successfully!`
    );
  }

  /**
   * Delete saved landing page
   */
  deleteSavedLanding(landingId) {
    const landing = this.savedLandings.find((l) => l.id === landingId);
    if (!landing) return;

    if (
      confirm(
        `Are you sure you want to delete "${landing.name}"? This action cannot be undone.`
      )
    ) {
      // Delete from storage
      storageManager.deleteLandingPage(landingId);

      // Update local data
      this.loadSavedLandings();

      // Update list
      this.updateSavedLandingsList();

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "landing",
          "Landing Page Deleted",
          `Deleted landing page: ${landing.name}`
        );
      }

      this.showSuccessMessage("Landing page deleted successfully");
    }
  }

  /**
   * Get current landing data
   */
  getCurrentLandingData() {
    return this.currentLandingData;
  }

  /**
   * Set landing data
   */
  setLandingData(landingData) {
    this.currentLandingData = landingData;
    this.currentTemplate = landingTemplates.getTemplate(landingData.templateId);
    this.updateFormControls();
    this.updateDynamicContent();
    this.updatePreview();
  }
}

// Create and export a singleton instance
const landingEditor = new LandingEditor();
window.landingEditor = landingEditor; // Make it globally available
