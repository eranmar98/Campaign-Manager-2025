/**
 * Email Template Editor for Campaign Manager
 * Handles email template creation, editing, and live preview
 */

class EmailEditor {
  constructor() {
    this.currentTemplate = null;
    this.currentEmailData = null;
    this.isInitialized = false;
    this.savedEmails = [];
    this.editingSectionIndex = -1;
    this.isMobileView = false;
  }

  /**
   * Initialize email editor
   */
  init() {
    if (this.isInitialized) return;

    // Load saved emails
    this.loadSavedEmails();

    // Initialize with default template
    this.loadTemplate("newsletter");

    // Initialize UI
    this.initializeTemplates();
    this.initializeEventListeners();
    this.updatePreview();

    // Add dashboard activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "email",
        "Email Editor Opened",
        "Started creating a new email template"
      );
    }

    this.isInitialized = true;
    console.log("Email Editor initialized");
  }

  /**
   * Load saved emails from storage
   */
  loadSavedEmails() {
    this.savedEmails = storageManager.getMarketingPages();
  }

  /**
   * Load email template
   */
  loadTemplate(templateId) {
    const template = emailTemplates.getTemplate(templateId);
    if (!template) {
      console.error("Template not found:", templateId);
      return;
    }

    this.currentTemplate = template;
    this.currentEmailData = {
      templateId: templateId,
      config: { ...template.config },
      structure: JSON.parse(JSON.stringify(template.structure)), // Deep clone
    };

    this.updateFormControls();
    this.updateSectionsDisplay();
    this.updatePreview();
  }

  /**
   * Initialize templates display
   */
  initializeTemplates() {
    const templateGrid = document.getElementById("emailTemplateGrid");
    if (!templateGrid) return;

    const templates = emailTemplates.getTemplates();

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
    const templateGrid = document.getElementById("emailTemplateGrid");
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
    // Header controls
    this.initializeHeaderControls();

    // Footer controls
    this.initializeFooterControls();

    // Style controls
    this.initializeStyleControls();

    // Section controls
    this.initializeSectionControls();

    // Action buttons
    this.initializeActionButtons();

    // Modal controls
    this.initializeModalControls();

    // Preview controls
    this.initializePreviewControls();
  }

  /**
   * Initialize header controls
   */
  initializeHeaderControls() {
    const headerTitle = document.getElementById("headerTitle");
    const headerSubtitle = document.getElementById("headerSubtitle");

    if (headerTitle) {
      headerTitle.addEventListener("input", (e) => {
        this.currentEmailData.structure.header.title = e.target.value;
        this.updatePreview();
      });
    }

    if (headerSubtitle) {
      headerSubtitle.addEventListener("input", (e) => {
        this.currentEmailData.structure.header.subtitle = e.target.value;
        this.updatePreview();
      });
    }
  }

  /**
   * Initialize footer controls
   */
  initializeFooterControls() {
    const footerContent = document.getElementById("footerContent");
    const footerAddress = document.getElementById("footerAddress");
    const footerUnsubscribe = document.getElementById("footerUnsubscribe");

    if (footerContent) {
      footerContent.addEventListener("input", (e) => {
        this.currentEmailData.structure.footer.content = e.target.value;
        this.updatePreview();
      });
    }

    if (footerAddress) {
      footerAddress.addEventListener("input", (e) => {
        this.currentEmailData.structure.footer.address = e.target.value;
        this.updatePreview();
      });
    }

    if (footerUnsubscribe) {
      footerUnsubscribe.addEventListener("input", (e) => {
        this.currentEmailData.structure.footer.unsubscribeText = e.target.value;
        this.updatePreview();
      });
    }
  }

  /**
   * Initialize style controls
   */
  initializeStyleControls() {
    // Font controls
    const fontFamily = document.getElementById("emailFontFamily");
    const fontSize = document.getElementById("emailFontSize");
    const lineHeight = document.getElementById("emailLineHeight");

    if (fontFamily) {
      fontFamily.addEventListener("change", (e) => {
        this.currentEmailData.config.fontFamily = e.target.value;
        this.updatePreview();
      });
    }

    if (fontSize) {
      fontSize.addEventListener("change", (e) => {
        this.currentEmailData.config.fontSize = e.target.value;
        this.updatePreview();
      });
    }

    if (lineHeight) {
      lineHeight.addEventListener("change", (e) => {
        this.currentEmailData.config.lineHeight = e.target.value;
        this.updatePreview();
      });
    }

    // Color controls
    this.initializeColorControl(
      "headerBgColor",
      "headerBgColorHex",
      "headerBackgroundColor"
    );
    this.initializeColorControl(
      "headerTextColor",
      "headerTextColorHex",
      "headerTextColor"
    );
    this.initializeColorControl(
      "contentBgColor",
      "contentBgColorHex",
      "contentBackgroundColor"
    );
    this.initializeColorControl(
      "contentTextColor",
      "contentTextColorHex",
      "textColor"
    );
    this.initializeColorControl("linkColor", "linkColorHex", "linkColor");
    this.initializeColorControl(
      "footerBgColor",
      "footerBgColorHex",
      "footerBackgroundColor"
    );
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
        this.currentEmailData.config[configKey] = color;
        this.updatePreview();
      });

      // Hex input change
      hexInput.addEventListener("input", (e) => {
        const color = e.target.value;
        if (this.isValidHexColor(color)) {
          colorInput.value = color;
          this.currentEmailData.config[configKey] = color;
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
   * Initialize section controls
   */
  initializeSectionControls() {
    const addSectionBtn = document.getElementById("addSectionBtn");
    if (addSectionBtn) {
      addSectionBtn.addEventListener("click", () => this.addNewSection());
    }
  }

  /**
   * Initialize action buttons
   */
  initializeActionButtons() {
    const saveBtn = document.getElementById("saveEmailBtn");
    const loadBtn = document.getElementById("loadEmailBtn");
    const exportBtn = document.getElementById("exportEmailBtn");
    const previewBtn = document.getElementById("previewEmailBtn");

    if (saveBtn) {
      saveBtn.addEventListener("click", () => this.showSaveModal());
    }

    if (loadBtn) {
      loadBtn.addEventListener("click", () => this.showLoadModal());
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => this.exportEmail());
    }

    if (previewBtn) {
      previewBtn.addEventListener("click", () => this.openEmailPreview());
    }
  }

  /**
   * Initialize preview controls
   */
  initializePreviewControls() {
    const resetBtn = document.getElementById("resetEmailBtn");
    const toggleViewBtn = document.getElementById("toggleViewBtn");
    const plainTextBtn = document.getElementById("showPlainTextBtn");

    if (resetBtn) {
      resetBtn.addEventListener("click", () => this.resetEmail());
    }

    if (toggleViewBtn) {
      toggleViewBtn.addEventListener("click", () => this.toggleMobileView());
    }

    if (plainTextBtn) {
      plainTextBtn.addEventListener("click", () => this.showPlainTextModal());
    }
  }

  /**
   * Initialize modal controls
   */
  initializeModalControls() {
    // Section editor modal
    const sectionForm = document.getElementById("sectionEditorForm");
    const closeSectionModal = document.getElementById("closeSectionModal");
    const cancelSectionBtn = document.getElementById("cancelSectionBtn");
    const deleteSectionBtn = document.getElementById("deleteSectionBtn");

    if (sectionForm) {
      sectionForm.addEventListener("submit", (e) => this.handleSectionSave(e));
    }

    if (closeSectionModal) {
      closeSectionModal.addEventListener("click", () =>
        this.hideSectionModal()
      );
    }

    if (cancelSectionBtn) {
      cancelSectionBtn.addEventListener("click", () => this.hideSectionModal());
    }

    if (deleteSectionBtn) {
      deleteSectionBtn.addEventListener("click", () =>
        this.deleteCurrentSection()
      );
    }

    // Section type change
    const sectionType = document.getElementById("sectionType");
    if (sectionType) {
      sectionType.addEventListener("change", () =>
        this.updateSectionFormControls()
      );
    }

    // Save email modal
    const saveEmailForm = document.getElementById("saveEmailForm");
    const closeSaveEmailModal = document.getElementById("closeSaveEmailModal");
    const cancelSaveEmailBtn = document.getElementById("cancelSaveEmailBtn");

    if (saveEmailForm) {
      saveEmailForm.addEventListener("submit", (e) => this.handleSaveEmail(e));
    }

    if (closeSaveEmailModal) {
      closeSaveEmailModal.addEventListener("click", () => this.hideSaveModal());
    }

    if (cancelSaveEmailBtn) {
      cancelSaveEmailBtn.addEventListener("click", () => this.hideSaveModal());
    }

    // Load email modal
    const closeLoadEmailModal = document.getElementById("closeLoadEmailModal");
    if (closeLoadEmailModal) {
      closeLoadEmailModal.addEventListener("click", () => this.hideLoadModal());
    }

    // Plain text modal
    const closePlainTextModal = document.getElementById("closePlainTextModal");
    const closePlainTextBtn = document.getElementById("closePlainTextBtn");
    const copyPlainTextBtn = document.getElementById("copyPlainTextBtn");

    if (closePlainTextModal) {
      closePlainTextModal.addEventListener("click", () =>
        this.hidePlainTextModal()
      );
    }

    if (closePlainTextBtn) {
      closePlainTextBtn.addEventListener("click", () =>
        this.hidePlainTextModal()
      );
    }

    if (copyPlainTextBtn) {
      copyPlainTextBtn.addEventListener("click", () =>
        this.copyPlainTextToClipboard()
      );
    }

    // Modal background clicks
    document
      .getElementById("sectionEditorModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "sectionEditorModal") this.hideSectionModal();
      });

    document
      .getElementById("saveEmailModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "saveEmailModal") this.hideSaveModal();
      });

    document
      .getElementById("loadEmailModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "loadEmailModal") this.hideLoadModal();
      });

    document
      .getElementById("plainTextModal")
      ?.addEventListener("click", (e) => {
        if (e.target.id === "plainTextModal") this.hidePlainTextModal();
      });
  }

  /**
   * Update form controls with current email data
   */
  updateFormControls() {
    if (!this.currentEmailData) return;

    const { structure, config } = this.currentEmailData;

    // Header controls
    this.updateInputValue("headerTitle", structure.header.title);
    this.updateInputValue("headerSubtitle", structure.header.subtitle);

    // Footer controls
    this.updateInputValue("footerContent", structure.footer.content);
    this.updateInputValue("footerAddress", structure.footer.address);
    this.updateInputValue(
      "footerUnsubscribe",
      structure.footer.unsubscribeText
    );

    // Style controls
    this.updateInputValue("emailFontFamily", config.fontFamily);
    this.updateInputValue("emailFontSize", config.fontSize);
    this.updateInputValue("emailLineHeight", config.lineHeight);

    // Color controls
    this.updateColorControls("headerBgColor", config.headerBackgroundColor);
    this.updateColorControls("headerTextColor", config.headerTextColor);
    this.updateColorControls("contentBgColor", config.contentBackgroundColor);
    this.updateColorControls("contentTextColor", config.textColor);
    this.updateColorControls("linkColor", config.linkColor);
    this.updateColorControls("footerBgColor", config.footerBackgroundColor);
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
   * Update sections display
   */
  updateSectionsDisplay() {
    const container = document.getElementById("sectionsContainer");
    if (!container || !this.currentEmailData) return;

    const sections = this.currentEmailData.structure.sections;

    if (sections.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📧</div>
          <p>No sections yet. Add your first section!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = sections
      .map((section, index) => {
        const icon = this.getSectionIcon(section.type);
        const preview = section.content
          ? section.content.substring(0, 50) +
            (section.content.length > 50 ? "..." : "")
          : "No content";

        return `
        <div class="section-item" data-section-index="${index}">
          <div class="section-icon">${icon}</div>
          <div class="section-content">
            <div class="section-title-text">${
              section.title || "Untitled Section"
            }</div>
            <div class="section-preview">${preview}</div>
          </div>
          <span class="section-type-badge">${section.type}</span>
          <div class="section-actions">
            <button class="btn btn-secondary btn-sm edit-section-btn" data-index="${index}">
              ✏️
            </button>
            <button class="btn btn-secondary btn-sm move-up-btn" data-index="${index}" ${
          index === 0 ? "disabled" : ""
        }>
              ⬆️
            </button>
            <button class="btn btn-secondary btn-sm move-down-btn" data-index="${index}" ${
          index === sections.length - 1 ? "disabled" : ""
        }>
              ⬇️
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    // Attach event listeners
    this.attachSectionEventListeners();
  }

  /**
   * Get icon for section type
   */
  getSectionIcon(type) {
    const icons = {
      content: "📝",
      hero: "🎯",
      cta: "🔘",
      features: "✅",
      announcement: "📢",
      offer: "🔥",
      urgency: "⏰",
      details: "📋",
      action: "👆",
    };
    return icons[type] || "📝";
  }

  /**
   * Attach event listeners to section items
   */
  attachSectionEventListeners() {
    // Edit section buttons
    document.querySelectorAll(".edit-section-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.editSection(index);
      });
    });

    // Move up buttons
    document.querySelectorAll(".move-up-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.moveSectionUp(index);
      });
    });

    // Move down buttons
    document.querySelectorAll(".move-down-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const index = parseInt(e.target.dataset.index);
        this.moveSectionDown(index);
      });
    });

    // Click on section item to edit
    document.querySelectorAll(".section-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const index = parseInt(item.dataset.sectionIndex);
          this.editSection(index);
        }
      });
    });
  }

  /**
   * Add new section
   */
  addNewSection() {
    const newSection = {
      type: "content",
      title: "New Section",
      content: "Add your content here...",
      imageUrl: "",
      imageAlt: "",
    };

    this.currentEmailData.structure.sections.push(newSection);
    this.updateSectionsDisplay();
    this.updatePreview();

    // Open editor for new section
    this.editSection(this.currentEmailData.structure.sections.length - 1);
  }

  /**
   * Edit section
   */
  editSection(index) {
    if (index < 0 || index >= this.currentEmailData.structure.sections.length)
      return;

    this.editingSectionIndex = index;
    const section = this.currentEmailData.structure.sections[index];

    // Populate form
    this.updateInputValue("sectionType", section.type);
    this.updateInputValue("sectionTitle", section.title);
    this.updateInputValue("sectionContent", section.content);
    this.updateInputValue("sectionImageUrl", section.imageUrl || "");
    this.updateInputValue("sectionImageAlt", section.imageAlt || "");
    this.updateInputValue("sectionButtonText", section.buttonText || "");
    this.updateInputValue("sectionButtonUrl", section.buttonUrl || "");
    this.updateInputValue("sectionBadge", section.badge || "");

    // Update form controls based on type
    this.updateSectionFormControls();

    // Show modal
    this.showSectionModal();
  }

  /**
   * Update section form controls based on type
   */
  updateSectionFormControls() {
    const sectionType = document.getElementById("sectionType")?.value;
    const ctaControls = document.getElementById("ctaControls");
    const specialControls = document.getElementById("specialControls");

    if (ctaControls) {
      ctaControls.style.display = ["cta", "urgency", "action"].includes(
        sectionType
      )
        ? "block"
        : "none";
    }

    if (specialControls) {
      specialControls.style.display = ["offer", "announcement"].includes(
        sectionType
      )
        ? "block"
        : "none";
    }
  }

  /**
   * Move section up
   */
  moveSectionUp(index) {
    if (index <= 0) return;

    const sections = this.currentEmailData.structure.sections;
    [sections[index - 1], sections[index]] = [
      sections[index],
      sections[index - 1],
    ];

    this.updateSectionsDisplay();
    this.updatePreview();
  }

  /**
   * Move section down
   */
  moveSectionDown(index) {
    const sections = this.currentEmailData.structure.sections;
    if (index >= sections.length - 1) return;

    [sections[index], sections[index + 1]] = [
      sections[index + 1],
      sections[index],
    ];

    this.updateSectionsDisplay();
    this.updatePreview();
  }

  /**
   * Handle section save
   */
  handleSectionSave(event) {
    event.preventDefault();

    if (this.editingSectionIndex < 0) return;

    const formData = new FormData(event.target);
    const sectionData = {
      type:
        formData.get("sectionType") ||
        document.getElementById("sectionType").value,
      title:
        formData.get("sectionTitle") ||
        document.getElementById("sectionTitle").value,
      content:
        formData.get("sectionContent") ||
        document.getElementById("sectionContent").value,
      imageUrl:
        formData.get("sectionImageUrl") ||
        document.getElementById("sectionImageUrl").value,
      imageAlt:
        formData.get("sectionImageAlt") ||
        document.getElementById("sectionImageAlt").value,
    };

    // Add CTA fields if applicable
    const ctaTypes = ["cta", "urgency", "action"];
    if (ctaTypes.includes(sectionData.type)) {
      sectionData.buttonText =
        formData.get("sectionButtonText") ||
        document.getElementById("sectionButtonText").value;
      sectionData.buttonUrl =
        formData.get("sectionButtonUrl") ||
        document.getElementById("sectionButtonUrl").value;
    }

    // Add special fields if applicable
    const specialTypes = ["offer", "announcement"];
    if (specialTypes.includes(sectionData.type)) {
      sectionData.badge =
        formData.get("sectionBadge") ||
        document.getElementById("sectionBadge").value;
    }

    // Update section
    this.currentEmailData.structure.sections[this.editingSectionIndex] =
      sectionData;

    // Update UI
    this.updateSectionsDisplay();
    this.updatePreview();
    this.hideSectionModal();
  }

  /**
   * Delete current section
   */
  deleteCurrentSection() {
    if (this.editingSectionIndex < 0) return;

    if (
      confirm(
        "Are you sure you want to delete this section? This action cannot be undone."
      )
    ) {
      this.currentEmailData.structure.sections.splice(
        this.editingSectionIndex,
        1
      );
      this.updateSectionsDisplay();
      this.updatePreview();
      this.hideSectionModal();
    }
  }

  /**
   * Show section modal
   */
  showSectionModal() {
    const modal = document.getElementById("sectionEditorModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on title input
      const titleInput = document.getElementById("sectionTitle");
      if (titleInput) {
        setTimeout(() => titleInput.focus(), 100);
      }
    }
  }

  /**
   * Hide section modal
   */
  hideSectionModal() {
    const modal = document.getElementById("sectionEditorModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
      this.editingSectionIndex = -1;
    }
  }

  /**
   * Update preview
   */
  updatePreview() {
    if (!this.currentEmailData) return;

    const preview = document.getElementById("emailPreview");
    if (!preview) return;

    try {
      const emailHTML = emailTemplates.generateEmailHTML(
        this.currentTemplate,
        this.currentEmailData
      );

      // Create an iframe for the email preview
      preview.innerHTML = `
        <iframe 
          srcdoc="${this.escapeHTML(emailHTML)}" 
          style="width: 100%; min-height: 600px; border: none; background: white;"
          onload="this.style.height = this.contentWindow.document.body.scrollHeight + 'px'"
        ></iframe>
      `;
    } catch (error) {
      console.error("Error generating email preview:", error);
      preview.innerHTML = `
        <div class="error-state" style="padding: 40px; text-align: center; color: var(--danger-color);">
          <h3>Preview Error</h3>
          <p>There was an error generating the email preview. Please check your content and try again.</p>
        </div>
      `;
    }
  }

  /**
   * Toggle mobile view
   */
  toggleMobileView() {
    this.isMobileView = !this.isMobileView;
    const preview = document.getElementById("emailPreview");
    const toggleBtn = document.getElementById("toggleViewBtn");

    if (preview && toggleBtn) {
      preview.classList.toggle("mobile-view", this.isMobileView);
      toggleBtn.textContent = this.isMobileView
        ? "💻 Desktop View"
        : "📱 Mobile View";
    }
  }

  /**
   * Reset email to template defaults
   */
  resetEmail() {
    if (
      confirm(
        "Are you sure you want to reset the email to template defaults? All changes will be lost."
      )
    ) {
      this.loadTemplate(this.currentEmailData.templateId);
    }
  }

  /**
   * Show save modal
   */
  showSaveModal() {
    const modal = document.getElementById("saveEmailModal");
    if (modal) {
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on name input
      const nameInput = document.getElementById("emailName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 100);
      }
    }
  }

  /**
   * Hide save modal
   */
  hideSaveModal() {
    const modal = document.getElementById("saveEmailModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";

      // Clear form
      const form = document.getElementById("saveEmailForm");
      if (form) {
        form.reset();
        validationManager.clearFormErrors("saveEmailForm");
      }
    }
  }

  /**
   * Handle save email
   */
  async handleSaveEmail(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const emailData = {
      name: formData.get("emailName"),
      description: formData.get("emailDescription"),
      templateId: this.currentEmailData.templateId,
      config: { ...this.currentEmailData.config },
      structure: JSON.parse(JSON.stringify(this.currentEmailData.structure)),
      createdAt: new Date().toISOString(),
    };

    // Validate
    const validation = this.validateEmailData(emailData);
    if (!validation.isValid) {
      validationManager.displayValidationErrors(
        "saveEmailErrors",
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
      // Save email
      const result = storageManager.saveMarketingPage(emailData);

      if (result.success) {
        // Update local data
        this.loadSavedEmails();

        // Add activity
        if (window.dashboardManager) {
          dashboardManager.addActivity(
            "email",
            "Email Template Saved",
            `Saved email template: ${emailData.name}`
          );
        }

        // Hide modal
        this.hideSaveModal();

        // Show success message
        this.showSuccessMessage("Email template saved successfully!");
      } else {
        validationManager.displayValidationErrors("saveEmailErrors", [
          result.message || "Failed to save email template",
        ]);
      }
    } catch (error) {
      console.error("Error saving email:", error);
      validationManager.displayValidationErrors("saveEmailErrors", [
        "An unexpected error occurred",
      ]);
    } finally {
      // Restore button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }

  /**
   * Validate email data
   */
  validateEmailData(data) {
    const errors = [];

    // Validate name
    const nameValidation = validationManager.validateLength(
      data.name,
      1,
      50,
      "Email name"
    );
    if (!nameValidation.isValid) {
      errors.push(...nameValidation.errors);
    }

    // Validate description
    if (data.description && data.description.length > 200) {
      errors.push("Description must not exceed 200 characters");
    }

    // Validate email structure
    const structureValidation = emailTemplates.validateEmailStructure(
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
   * Show load modal
   */
  showLoadModal() {
    const modal = document.getElementById("loadEmailModal");
    if (modal) {
      this.updateSavedEmailsList();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  }

  /**
   * Hide load modal
   */
  hideLoadModal() {
    const modal = document.getElementById("loadEmailModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  /**
   * Update saved emails list
   */
  updateSavedEmailsList() {
    const listContainer = document.getElementById("savedEmailsList");
    if (!listContainer) return;

    if (this.savedEmails.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📧</div>
          <h3>No saved email templates</h3>
          <p>Create and save email templates to see them here</p>
        </div>
      `;
      return;
    }

    // Sort emails by date (newest first)
    const sortedEmails = [...this.savedEmails].sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt) -
        new Date(a.updatedAt || a.createdAt)
    );

    listContainer.innerHTML = sortedEmails
      .map((email) => this.createSavedEmailHTML(email))
      .join("");

    // Attach event listeners
    this.attachSavedEmailEventListeners();
  }

  /**
   * Create HTML for saved email item
   */
  createSavedEmailHTML(email) {
    const date = new Date(
      email.updatedAt || email.createdAt
    ).toLocaleDateString();
    const template = emailTemplates.getTemplate(email.templateId);
    const templateName = template ? template.name : "Unknown";

    return `
      <div class="saved-email-item" data-email-id="${email.id}">
        <div class="email-thumbnail">📧</div>
        <div class="email-info">
          <h4>${email.name}</h4>
          <p>${email.description || "No description"}</p>
          <div class="email-meta">
            <span class="email-tag">${templateName}</span>
            <span class="email-tag">${
              email.structure.sections.length
            } sections</span>
            <span class="email-tag">${date}</span>
          </div>
        </div>
        <div class="email-actions">
          <button class="btn btn-primary btn-sm load-email-btn" data-id="${
            email.id
          }">
            Load
          </button>
          <button class="btn btn-danger btn-sm delete-email-btn" data-id="${
            email.id
          }">
            Delete
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Attach event listeners for saved email items
   */
  attachSavedEmailEventListeners() {
    // Load email buttons
    document.querySelectorAll(".load-email-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const emailId = parseInt(e.target.dataset.id);
        this.loadEmail(emailId);
      });
    });

    // Delete email buttons
    document.querySelectorAll(".delete-email-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const emailId = parseInt(e.target.dataset.id);
        this.deleteSavedEmail(emailId);
      });
    });

    // Click on email item to load
    document.querySelectorAll(".saved-email-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.classList.contains("btn")) {
          const emailId = parseInt(item.dataset.emailId);
          this.loadEmail(emailId);
        }
      });
    });
  }

  /**
   * Load email
   */
  loadEmail(emailId) {
    const email = this.savedEmails.find((e) => e.id === emailId);
    if (!email) return;

    // Load email data
    this.currentEmailData = {
      templateId: email.templateId,
      config: { ...email.config },
      structure: JSON.parse(JSON.stringify(email.structure)),
    };

    // Update template
    this.currentTemplate = emailTemplates.getTemplate(email.templateId);

    // Update UI
    this.updateTemplateSelection(email.templateId);
    this.updateFormControls();
    this.updateSectionsDisplay();
    this.updatePreview();

    // Hide modal
    this.hideLoadModal();

    // Add activity
    if (window.dashboardManager) {
      dashboardManager.addActivity(
        "email",
        "Email Template Loaded",
        `Loaded email template: ${email.name}`
      );
    }

    this.showSuccessMessage(
      `Email template "${email.name}" loaded successfully!`
    );
  }

  /**
   * Delete saved email
   */
  deleteSavedEmail(emailId) {
    const email = this.savedEmails.find((e) => e.id === emailId);
    if (!email) return;

    if (
      confirm(
        `Are you sure you want to delete "${email.name}"? This action cannot be undone.`
      )
    ) {
      // Delete from storage
      storageManager.deleteMarketingPage(emailId);

      // Update local data
      this.loadSavedEmails();

      // Update list
      this.updateSavedEmailsList();

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "email",
          "Email Template Deleted",
          `Deleted email template: ${email.name}`
        );
      }

      this.showSuccessMessage("Email template deleted successfully");
    }
  }

  /**
   * Export email as HTML
   */
  exportEmail() {
    if (!this.currentEmailData) return;

    try {
      const emailHTML = emailTemplates.generateEmailHTML(
        this.currentTemplate,
        this.currentEmailData
      );

      // Create and download file
      const blob = new Blob([emailHTML], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `email-template-${Date.now()}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Add activity
      if (window.dashboardManager) {
        dashboardManager.addActivity(
          "email",
          "Email Template Exported",
          "Exported email template as HTML file"
        );
      }

      this.showSuccessMessage("Email template exported successfully!");
    } catch (error) {
      console.error("Error exporting email:", error);
      this.showSuccessMessage("Error exporting email template", "error");
    }
  }

  /**
   * Open email preview in new window
   */
  openEmailPreview() {
    if (!this.currentEmailData) return;

    try {
      const emailHTML = emailTemplates.generateEmailHTML(
        this.currentTemplate,
        this.currentEmailData
      );
      const previewWindow = window.open(
        "",
        "_blank",
        "width=800,height=600,scrollbars=yes"
      );
      previewWindow.document.open();
      previewWindow.document.write(emailHTML);
      previewWindow.document.close();
    } catch (error) {
      console.error("Error opening preview:", error);
      this.showSuccessMessage("Error opening email preview", "error");
    }
  }

  /**
   * Show plain text modal
   */
  showPlainTextModal() {
    if (!this.currentEmailData) return;

    const modal = document.getElementById("plainTextModal");
    const textArea = document.getElementById("plainTextContent");

    if (modal && textArea) {
      try {
        const plainText = emailTemplates.generatePlainText(
          this.currentEmailData.structure
        );
        textArea.value = plainText;
        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
      } catch (error) {
        console.error("Error generating plain text:", error);
        this.showSuccessMessage("Error generating plain text version", "error");
      }
    }
  }

  /**
   * Hide plain text modal
   */
  hidePlainTextModal() {
    const modal = document.getElementById("plainTextModal");
    if (modal) {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  /**
   * Copy plain text to clipboard
   */
  async copyPlainTextToClipboard() {
    const textArea = document.getElementById("plainTextContent");
    if (!textArea) return;

    try {
      await navigator.clipboard.writeText(textArea.value);
      this.showSuccessMessage("Plain text copied to clipboard!");
    } catch (error) {
      // Fallback for older browsers
      textArea.select();
      document.execCommand("copy");
      this.showSuccessMessage("Plain text copied to clipboard!");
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

  /**
   * Get current email data
   */
  getCurrentEmailData() {
    return this.currentEmailData;
  }

  /**
   * Set email data
   */
  setEmailData(emailData) {
    this.currentEmailData = emailData;
    this.currentTemplate = emailTemplates.getTemplate(emailData.templateId);
    this.updateFormControls();
    this.updateSectionsDisplay();
    this.updatePreview();
  }
}

// Create and export a singleton instance
const emailEditor = new EmailEditor();
window.emailEditor = emailEditor; // Make it globally available
