/**
 * Banner Templates for Campaign Manager
 * Provides pre-designed templates for both banner sizes
 */

class BannerTemplates {
  constructor() {
    this.templates = {
      square: this.getSquareTemplates(),
      vertical: this.getVerticalTemplates(),
    };
  }

  /**
   * Get all templates for a specific banner type
   */
  getTemplates(bannerType) {
    return this.templates[bannerType] || [];
  }

  /**
   * Get specific template by type and id
   */
  getTemplate(bannerType, templateId) {
    const templates = this.getTemplates(bannerType);
    return templates.find((template) => template.id === templateId) || null;
  }

  /**
   * Square Banner Templates (250x250)
   */
  getSquareTemplates() {
    return [
      {
        id: "square-modern",
        name: "Modern",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiMwMDdiZmYiLz48dGV4dCB4PSI1MCIgeT0iNTUiIGZpbGw9IndoaXRlIiBmb250LXNpemU9IjE0IiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk1vZGVybjwvdGV4dD48L3N2Zz4=",
        config: {
          backgroundColor: "#007bff",
          backgroundGradient:
            "linear-gradient(135deg, #007bff 0%, #0056b3 100%)",
          textColor: "#ffffff",
          fontSize: 24,
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          text: "Your Text Here",
          padding: 20,
          borderRadius: 8,
          border: "none",
          boxShadow: "0 4px 12px rgba(0, 123, 255, 0.3)",
        },
        layout: {
          textPosition: "center",
          logoPosition: "top-left",
          buttonPosition: "bottom-center",
        },
      },
      {
        id: "square-gradient",
        name: "Gradient",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJncmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojZmY2YjZiO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzRlY2RjNDtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0idXJsKCNncmFkKSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZmlsbD0id2hpdGUiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtZmFtaWx5PSJBcmlhbCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+R3JhZGllbnQ8L3RleHQ+PC9zdmc+",
        config: {
          backgroundColor: "#ff6b6b",
          backgroundGradient:
            "linear-gradient(45deg, #ff6b6b 0%, #4ecdc4 100%)",
          textColor: "#ffffff",
          fontSize: 22,
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          text: "Amazing Offer!",
          padding: 25,
          borderRadius: 12,
          border: "2px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
        },
        layout: {
          textPosition: "center",
          logoPosition: "top-right",
          buttonPosition: "bottom-center",
        },
      },
      {
        id: "square-minimal",
        name: "Minimal",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmOGY5ZmEiIHN0cm9rZT0iI2RlZTJlNiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHRleHQgeD0iNTAiIHk9IjU1IiBmaWxsPSIjMjEyNTI5IiBmb250LXNpemU9IjEyIiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk1pbmltYWw8L3RleHQ+PC9zdmc+",
        config: {
          backgroundColor: "#f8f9fa",
          backgroundGradient: "none",
          textColor: "#212529",
          fontSize: 20,
          fontFamily: "Arial, sans-serif",
          fontWeight: "normal",
          textAlign: "center",
          text: "Clean Design",
          padding: 30,
          borderRadius: 4,
          border: "2px solid #dee2e6",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        },
        layout: {
          textPosition: "center",
          logoPosition: "none",
          buttonPosition: "none",
        },
      },
    ];
  }

  /**
   * Vertical Banner Templates (300x600)
   */
  getVerticalTemplates() {
    return [
      {
        id: "vertical-hero",
        name: "Hero",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgNTAgMTAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI1MCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiMyOGE3NDUiLz48dGV4dCB4PSIyNSIgeT0iNTUiIGZpbGw9IndoaXRlIiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SGVybzwvdGV4dD48L3N2Zz4=",
        config: {
          backgroundColor: "#28a745",
          backgroundGradient:
            "linear-gradient(180deg, #28a745 0%, #155724 100%)",
          textColor: "#ffffff",
          fontSize: 28,
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          text: "Big Sale\nUp to 50% Off",
          padding: 30,
          borderRadius: 0,
          border: "none",
          boxShadow: "0 6px 20px rgba(40, 167, 69, 0.3)",
        },
        layout: {
          textPosition: "top-center",
          logoPosition: "bottom-center",
          buttonPosition: "bottom-center",
        },
      },
      {
        id: "vertical-product",
        name: "Product Focus",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgNTAgMTAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI1MCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmZmM3MDciLz48dGV4dCB4PSIyNSIgeT0iMjAiIGZpbGw9IiMyMTI1MjkiIGZvbnQtc2l6ZT0iNiIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Qcm9kdWN0PC90ZXh0Pjx0ZXh0IHg9IjI1IiB5PSI4NSIgZmlsbD0iIzIxMjUyOSIgZm9udC1zaXplPSI2IiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkZvY3VzPC90ZXh0PjwvdGV4dD48L3N2Zz4=",
        config: {
          backgroundColor: "#ffc107",
          backgroundGradient:
            "linear-gradient(180deg, #ffc107 0%, #e0a800 100%)",
          textColor: "#212529",
          fontSize: 24,
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          text: "New Product\nLaunching Soon",
          padding: 25,
          borderRadius: 8,
          border: "3px solid #212529",
          boxShadow: "0 4px 16px rgba(255, 193, 7, 0.4)",
        },
        layout: {
          textPosition: "top-center",
          logoPosition: "middle-center",
          buttonPosition: "bottom-center",
        },
      },
      {
        id: "vertical-elegant",
        name: "Elegant",
        thumbnail:
          "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgNTAgMTAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI1MCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiMzNDNhNDAiLz48dGV4dCB4PSIyNSIgeT0iNTUiIGZpbGw9IiNmOGY5ZmEiIGZvbnQtc2l6ZT0iNyIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5FbGVnYW50PC90ZXh0Pjwvc3ZnPg==",
        config: {
          backgroundColor: "#343a40",
          backgroundGradient:
            "linear-gradient(180deg, #343a40 0%, #1d2124 100%)",
          textColor: "#f8f9fa",
          fontSize: 26,
          fontFamily: "Georgia, serif",
          fontWeight: "normal",
          textAlign: "center",
          text: "Premium\nCollection",
          padding: 35,
          borderRadius: 0,
          border: "1px solid #6c757d",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        },
        layout: {
          textPosition: "center",
          logoPosition: "top-center",
          buttonPosition: "bottom-center",
        },
      },
    ];
  }

  /**
   * Apply template to banner configuration
   */
  applyTemplate(bannerType, templateId, currentConfig = {}) {
    const template = this.getTemplate(bannerType, templateId);
    if (!template) {
      console.warn(
        `Template ${templateId} not found for banner type ${bannerType}`
      );
      return currentConfig;
    }

    // Merge template config with current config, prioritizing template
    return {
      ...currentConfig,
      ...template.config,
      templateId: templateId,
      templateName: template.name,
      layout: template.layout,
    };
  }

  /**
   * Get default configuration for a banner type
   */
  getDefaultConfig(bannerType) {
    const templates = this.getTemplates(bannerType);
    if (templates.length > 0) {
      return this.applyTemplate(bannerType, templates[0].id);
    }

    // Fallback default config
    return {
      backgroundColor: "#ffffff",
      backgroundGradient: "none",
      textColor: "#212529",
      fontSize: bannerType === "square" ? 24 : 28,
      fontFamily: "Arial, sans-serif",
      fontWeight: "normal",
      textAlign: "center",
      text: "Your Text Here",
      padding: 20,
      borderRadius: 0,
      border: "none",
      boxShadow: "none",
      layout: {
        textPosition: "center",
        logoPosition: "none",
        buttonPosition: "none",
      },
    };
  }

  /**
   * Generate CSS styles from config
   */
  generateStyles(config) {
    // Map text alignment to flexbox justify-content values
    const getJustifyContent = (textAlign) => {
      switch (textAlign) {
        case "left":
          return "flex-start";
        case "right":
          return "flex-end";
        case "center":
        default:
          return "center";
      }
    };

    const styles = {
      backgroundColor: config.backgroundColor || "#ffffff",
      color: config.textColor || "#212529",
      fontSize: `${config.fontSize || 24}px`,
      fontFamily: config.fontFamily || "Arial, sans-serif",
      fontWeight: config.fontWeight || "normal",
      textAlign: config.textAlign || "center",
      padding: `${config.padding || 20}px`,
      borderRadius: `${config.borderRadius || 0}px`,
      border: config.border || "none",
      boxShadow: config.boxShadow || "none",
      background:
        config.backgroundGradient !== "none" && config.backgroundGradient
          ? config.backgroundGradient
          : config.backgroundColor,
      display: "flex",
      alignItems: "center",
      justifyContent: getJustifyContent(config.textAlign || "center"),
      position: "relative",
      overflow: "hidden",
      wordWrap: "break-word",
      whiteSpace: "pre-line",
    };

    return styles;
  }

  /**
   * Export all templates (useful for debugging or external use)
   */
  exportAllTemplates() {
    return {
      square: this.getSquareTemplates(),
      vertical: this.getVerticalTemplates(),
    };
  }

  /**
   * Import custom template
   */
  addCustomTemplate(bannerType, template) {
    if (!this.templates[bannerType]) {
      console.error(`Invalid banner type: ${bannerType}`);
      return false;
    }

    // Validate template structure
    if (!template.id || !template.name || !template.config) {
      console.error("Invalid template structure");
      return false;
    }

    // Check if template already exists
    const existingTemplate = this.getTemplate(bannerType, template.id);
    if (existingTemplate) {
      console.warn(`Template ${template.id} already exists, replacing...`);
    }

    // Add or replace template
    const templates = this.templates[bannerType];
    const existingIndex = templates.findIndex((t) => t.id === template.id);

    if (existingIndex >= 0) {
      templates[existingIndex] = template;
    } else {
      templates.push(template);
    }

    return true;
  }
}

// Create and export a singleton instance
const bannerTemplates = new BannerTemplates();
window.bannerTemplates = bannerTemplates; // Make it globally available
