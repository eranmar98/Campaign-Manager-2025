/**
 * Email Templates for Campaign Manager
 * Provides pre-designed email templates optimized for email delivery
 * All templates use 650px width and email-safe HTML/CSS
 */

class EmailTemplates {
  constructor() {
    this.templates = {
      newsletter: this.getNewsletterTemplate(),
      promotional: this.getPromotionalTemplate(),
      announcement: this.getAnnouncementTemplate(),
    };
  }

  /**
   * Get all email templates
   */
  getTemplates() {
    return [
      this.templates.newsletter,
      this.templates.promotional,
      this.templates.announcement,
    ];
  }

  /**
   * Get specific template by id
   */
  getTemplate(templateId) {
    return (
      Object.values(this.templates).find(
        (template) => template.id === templateId
      ) || null
    );
  }

  /**
   * Newsletter Template - Clean and professional
   */
  getNewsletterTemplate() {
    return {
      id: "newsletter",
      name: "Newsletter",
      description:
        "Clean newsletter layout with header, content sections, and footer",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmOGY5ZmEiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iMTUiIGZpbGw9IiMwMDdiZmYiLz48cmVjdCB4PSI1IiB5PSIyNSIgd2lkdGg9IjkwIiBoZWlnaHQ9IjQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZGVlMmU2Ii8+PHJlY3QgeD0iNSIgeT0iNzAiIHdpZHRoPSI5MCIgaGVpZ2h0PSI0MCIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2RlZTJlNiIvPjx0ZXh0IHg9IjUwIiB5PSIxMTUiIGZpbGw9IiM2Yzc1N2QiIGZvbnQtc2l6ZT0iNiIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5OZXdzbGV0dGVyPC90ZXh0Pjwvc3ZnPg==",
      config: {
        backgroundColor: "#f8f9fa",
        headerBackgroundColor: "#007bff",
        headerTextColor: "#ffffff",
        contentBackgroundColor: "#ffffff",
        textColor: "#212529",
        linkColor: "#007bff",
        footerBackgroundColor: "#6c757d",
        footerTextColor: "#ffffff",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        fontSize: "16px",
        lineHeight: "1.6",
      },
      structure: {
        header: {
          title: "Your Newsletter Title",
          subtitle: "Monthly insights and updates",
        },
        sections: [
          {
            type: "hero",
            title: "Welcome to Our Newsletter",
            content:
              "Stay updated with the latest news, insights, and exclusive content delivered directly to your inbox.",
            imageUrl: "",
            imageAlt: "Newsletter hero image",
          },
          {
            type: "content",
            title: "Latest News & Updates",
            content:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
            imageUrl: "",
            imageAlt: "Content image",
          },
          {
            type: "cta",
            title: "Ready to Get Started?",
            content:
              "Join thousands of satisfied customers who trust our services.",
            buttonText: "Learn More",
            buttonUrl: "#",
          },
        ],
        footer: {
          content: "© 2024 Your Company Name. All rights reserved.",
          unsubscribeText:
            "If you no longer wish to receive these emails, you can unsubscribe here.",
          address: "123 Business Street, City, State 12345",
        },
      },
    };
  }

  /**
   * Promotional Template - Eye-catching design for sales and offers
   */
  getPromotionalTemplate() {
    return {
      id: "promotional",
      name: "Promotional",
      description:
        "Bold promotional layout perfect for sales, offers, and marketing campaigns",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmZmY1ZjUiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iMzAiIGZpbGw9IiNkYzM1NDUiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjIwIiByPSI4IiBmaWxsPSIjZmZjMTA3Ii8+PHJlY3QgeD0iNSIgeT0iNDAiIHdpZHRoPSI5MCIgaGVpZ2h0PSI0MCIgZmlsbD0id2hpdGUiIHN0cm9rZT0iI2RjMzU0NSIgc3Ryb2tlLXdpZHRoPSIyIi8+PHJlY3QgeD0iMjUiIHk9Ijk1IiB3aWR0aD0iNTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkYzM1NDUiIHJ4PSI1Ii8+PHRleHQgeD0iNTAiIHk9IjExNSIgZmlsbD0iIzZjNzU3ZCIgZm9udC1zaXplPSI2IiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlByb21vdGlvbmFsPC90ZXh0Pjwvc3ZnPg==",
      config: {
        backgroundColor: "#fff5f5",
        headerBackgroundColor: "#dc3545",
        headerTextColor: "#ffffff",
        contentBackgroundColor: "#ffffff",
        textColor: "#212529",
        linkColor: "#dc3545",
        accentColor: "#ffc107",
        footerBackgroundColor: "#212529",
        footerTextColor: "#ffffff",
        fontFamily: "'Arial', sans-serif",
        fontSize: "16px",
        lineHeight: "1.5",
      },
      structure: {
        header: {
          title: "SPECIAL OFFER",
          subtitle: "Limited Time Only!",
        },
        sections: [
          {
            type: "offer",
            title: "🔥 50% OFF Everything!",
            content:
              "Don't miss out on our biggest sale of the year. Save big on all your favorite products.",
            badge: "SALE",
            imageUrl: "",
            imageAlt: "Sale banner",
          },
          {
            type: "features",
            title: "Why Choose Us?",
            content:
              "✅ Free Shipping\n✅ 30-Day Returns\n✅ 24/7 Customer Support\n✅ Satisfaction Guaranteed",
            imageUrl: "",
            imageAlt: "Features",
          },
          {
            type: "urgency",
            title: "⏰ Hurry! Sale Ends Soon",
            content:
              "This exclusive offer won't last long. Shop now and save before it's too late!",
            buttonText: "Shop Now",
            buttonUrl: "#",
          },
        ],
        footer: {
          content: "© 2024 Your Store. All rights reserved.",
          unsubscribeText: "Unsubscribe from promotional emails",
          address: "123 Commerce Ave, Shopping District, State 12345",
        },
      },
    };
  }

  /**
   * Announcement Template - Professional layout for company news and updates
   */
  getAnnouncementTemplate() {
    return {
      id: "announcement",
      name: "Announcement",
      description:
        "Professional announcement layout for company news, updates, and important communications",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmZmZmZmYiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iMjAiIGZpbGw9IiMyOGE3NDUiLz48Y2lyY2xlIGN4PSIyMCIgY3k9IjE1IiByPSI1IiBmaWxsPSJ3aGl0ZSIvPjxyZWN0IHg9IjUiIHk9IjMwIiB3aWR0aD0iOTAiIGhlaWdodD0iNTAiIGZpbGw9IiNmOGY5ZmEiIHN0cm9rZT0iIzI4YTc0NSIvPjxyZWN0IHg9IjUiIHk9Ijg1IiB3aWR0aD0iOTAiIGhlaWdodD0iMjAiIGZpbGw9IiNlOWVjZWYiLz48dGV4dCB4PSI1MCIgeT0iMTE1IiBmaWxsPSIjNmM3NTdkIiBmb250LXNpemU9IjYiIGZvbnQtZmFtaWx5PSJBcmlhbCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QW5ub3VuY2VtZW50PC90ZXh0Pjwvc3ZnPg==",
      config: {
        backgroundColor: "#ffffff",
        headerBackgroundColor: "#28a745",
        headerTextColor: "#ffffff",
        contentBackgroundColor: "#f8f9fa",
        textColor: "#212529",
        linkColor: "#28a745",
        borderColor: "#28a745",
        footerBackgroundColor: "#e9ecef",
        footerTextColor: "#6c757d",
        fontFamily: "'Georgia', serif",
        fontSize: "16px",
        lineHeight: "1.7",
      },
      structure: {
        header: {
          title: "Important Announcement",
          subtitle: "Company News & Updates",
        },
        sections: [
          {
            type: "announcement",
            title: "📢 We Have Big News to Share",
            content:
              "We're excited to announce some important updates that will enhance your experience with our services.",
            date: new Date().toLocaleDateString(),
            imageUrl: "",
            imageAlt: "Announcement image",
          },
          {
            type: "details",
            title: "What's New?",
            content:
              "Our team has been working hard to bring you new features and improvements. Here's what you can expect:\n\n• Enhanced user experience\n• Improved performance\n• New integrations\n• Better customer support",
            imageUrl: "",
            imageAlt: "What's new",
          },
          {
            type: "action",
            title: "Learn More About These Changes",
            content:
              "Visit our blog to read the full details about these exciting updates and how they benefit you.",
            buttonText: "Read Full Article",
            buttonUrl: "#",
          },
        ],
        footer: {
          content: "© 2024 Your Company. All rights reserved.",
          unsubscribeText: "Manage your email preferences",
          address: "456 Corporate Blvd, Business Park, State 12345",
        },
      },
    };
  }

  /**
   * Generate email-safe HTML for a template
   */
  generateEmailHTML(template, customData = {}) {
    const config = { ...template.config, ...customData.config };
    const structure = { ...template.structure, ...customData.structure };

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${structure.header.title}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style type="text/css">
    /* Email-safe CSS reset and styles */
    table { border-spacing: 0; border-collapse: collapse; }
    td { padding: 0; }
    img { border: 0; line-height: 100%; outline: none; text-decoration: none; }
    .email-container { max-width: 650px; margin: 0 auto; background-color: ${
      config.backgroundColor
    }; }
    .email-header { background-color: ${config.headerBackgroundColor}; color: ${
      config.headerTextColor
    }; }
    .email-content { background-color: ${
      config.contentBackgroundColor
    }; color: ${config.textColor}; }
    .email-footer { background-color: ${config.footerBackgroundColor}; color: ${
      config.footerTextColor
    }; }
    .section { border-bottom: 1px solid #e9ecef; }
    .button { display: inline-block; padding: 12px 24px; background-color: ${
      config.linkColor
    }; color: white; text-decoration: none; border-radius: 4px; font-weight: bold; }
    a { color: ${config.linkColor}; }
    
    /* Responsive styles */
    @media only screen and (max-width: 480px) {
      .email-container { width: 100% !important; }
      .responsive-table { width: 100% !important; }
      .responsive-td { display: block !important; width: 100% !important; text-align: center !important; }
      .mobile-hide { display: none !important; }
      .mobile-center { text-align: center !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 20px; font-family: ${
      config.fontFamily
    }; font-size: ${config.fontSize}; line-height: ${
      config.lineHeight
    }; background-color: ${config.backgroundColor};">
  
  <!-- Email Container -->
  <table role="presentation" class="email-container" width="650" style="margin: 0 auto; background-color: ${
    config.backgroundColor
  };">
    
    <!-- Header -->
    <tr>
      <td class="email-header" style="padding: 30px 40px; text-align: center; background-color: ${
        config.headerBackgroundColor
      }; color: ${config.headerTextColor};">
        <h1 style="margin: 0 0 10px 0; font-size: 28px; font-weight: bold;">${
          structure.header.title
        }</h1>
        ${
          structure.header.subtitle
            ? `<p style="margin: 0; font-size: 16px; opacity: 0.9;">${structure.header.subtitle}</p>`
            : ""
        }
      </td>
    </tr>

    <!-- Content Sections -->
    ${structure.sections
      .map((section) => this.generateSectionHTML(section, config))
      .join("")}

    <!-- Footer -->
    <tr>
      <td class="email-footer" style="padding: 30px 40px; text-align: center; background-color: ${
        config.footerBackgroundColor
      }; color: ${config.footerTextColor}; font-size: 14px;">
        <p style="margin: 0 0 15px 0;">${structure.footer.content}</p>
        ${
          structure.footer.address
            ? `<p style="margin: 0 0 15px 0; opacity: 0.8;">${structure.footer.address}</p>`
            : ""
        }
        <p style="margin: 0; opacity: 0.7; font-size: 12px;">
          <a href="#" style="color: ${
            config.footerTextColor
          }; text-decoration: underline;">
            ${structure.footer.unsubscribeText}
          </a>
        </p>
      </td>
    </tr>

  </table>

</body>
</html>`;
  }

  /**
   * Generate HTML for individual sections
   */
  generateSectionHTML(section, config) {
    const padding = "padding: 40px;";
    const imageHTML = section.imageUrl
      ? `<img src="${section.imageUrl}" alt="${
          section.imageAlt || ""
        }" style="max-width: 100%; height: auto; display: block; margin: 0 0 20px 0;" />`
      : "";

    switch (section.type) {
      case "hero":
      case "announcement":
        return `
          <tr>
            <td class="email-content section" style="${padding} text-align: center; background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${imageHTML}
              <h2 style="margin: 0 0 20px 0; font-size: 24px; color: ${
                config.textColor
              };">${section.title}</h2>
              <p style="margin: 0; font-size: 16px; line-height: 1.6;">${section.content.replace(
                /\n/g,
                "<br>"
              )}</p>
              ${
                section.date
                  ? `<p style="margin: 15px 0 0 0; font-size: 14px; color: #6c757d; font-style: italic;">${section.date}</p>`
                  : ""
              }
            </td>
          </tr>`;

      case "content":
      case "details":
        return `
          <tr>
            <td class="email-content section" style="${padding} background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${imageHTML}
              <h3 style="margin: 0 0 15px 0; font-size: 20px; color: ${
                config.textColor
              };">${section.title}</h3>
              <p style="margin: 0; font-size: 16px; line-height: 1.6;">${section.content.replace(
                /\n/g,
                "<br>"
              )}</p>
            </td>
          </tr>`;

      case "offer":
        return `
          <tr>
            <td class="email-content section" style="${padding} text-align: center; background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${
                section.badge
                  ? `<div style="display: inline-block; background-color: ${
                      config.accentColor || config.linkColor
                    }; color: white; padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-bottom: 20px;">${
                      section.badge
                    }</div>`
                  : ""
              }
              ${imageHTML}
              <h2 style="margin: 0 0 20px 0; font-size: 32px; color: ${
                config.linkColor
              }; font-weight: bold;">${section.title}</h2>
              <p style="margin: 0; font-size: 18px; line-height: 1.5;">${
                section.content
              }</p>
            </td>
          </tr>`;

      case "features":
        return `
          <tr>
            <td class="email-content section" style="${padding} background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${imageHTML}
              <h3 style="margin: 0 0 20px 0; font-size: 22px; color: ${
                config.textColor
              };">${section.title}</h3>
              <div style="font-size: 16px; line-height: 1.8;">${section.content.replace(
                /\n/g,
                "<br>"
              )}</div>
            </td>
          </tr>`;

      case "cta":
      case "urgency":
      case "action":
        return `
          <tr>
            <td class="email-content section" style="${padding} text-align: center; background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${imageHTML}
              <h3 style="margin: 0 0 15px 0; font-size: 22px; color: ${
                config.textColor
              };">${section.title}</h3>
              <p style="margin: 0 0 25px 0; font-size: 16px; line-height: 1.6;">${
                section.content
              }</p>
              ${
                section.buttonText
                  ? `<a href="${
                      section.buttonUrl || "#"
                    }" class="button" style="display: inline-block; padding: 15px 30px; background-color: ${
                      config.linkColor
                    }; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">${
                      section.buttonText
                    }</a>`
                  : ""
              }
            </td>
          </tr>`;

      default:
        return `
          <tr>
            <td class="email-content section" style="${padding} background-color: ${
          config.contentBackgroundColor
        }; color: ${config.textColor};">
              ${imageHTML}
              <h3 style="margin: 0 0 15px 0; font-size: 20px; color: ${
                config.textColor
              };">${section.title}</h3>
              <p style="margin: 0; font-size: 16px; line-height: 1.6;">${section.content.replace(
                /\n/g,
                "<br>"
              )}</p>
            </td>
          </tr>`;
    }
  }

  /**
   * Get default email configuration
   */
  getDefaultConfig() {
    return this.templates.newsletter.config;
  }

  /**
   * Create custom email from structure
   */
  createCustomEmail(structure, config) {
    return {
      id: `custom-${Date.now()}`,
      name: "Custom Email",
      description: "Custom email template",
      config: { ...this.getDefaultConfig(), ...config },
      structure: structure,
    };
  }

  /**
   * Validate email structure
   */
  validateEmailStructure(structure) {
    const errors = [];

    if (!structure.header || !structure.header.title) {
      errors.push("Email must have a header with a title");
    }

    if (
      !structure.sections ||
      !Array.isArray(structure.sections) ||
      structure.sections.length === 0
    ) {
      errors.push("Email must have at least one content section");
    }

    if (!structure.footer || !structure.footer.content) {
      errors.push("Email must have footer content");
    }

    // Validate each section
    if (structure.sections) {
      structure.sections.forEach((section, index) => {
        if (!section.title || !section.content) {
          errors.push(`Section ${index + 1} must have both title and content`);
        }
        if (section.buttonText && !section.buttonUrl) {
          errors.push(`Section ${index + 1} has button text but no URL`);
        }
      });
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Generate plain text version of email
   */
  generatePlainText(structure) {
    let plainText = `${structure.header.title}\n`;
    if (structure.header.subtitle) {
      plainText += `${structure.header.subtitle}\n`;
    }
    plainText += "\n" + "=".repeat(50) + "\n\n";

    structure.sections.forEach((section) => {
      plainText += `${section.title}\n\n`;
      plainText += `${section.content.replace(/<br>/g, "\n")}\n\n`;
      if (section.buttonText && section.buttonUrl) {
        plainText += `${section.buttonText}: ${section.buttonUrl}\n\n`;
      }
      plainText += "-".repeat(30) + "\n\n";
    });

    plainText += `${structure.footer.content}\n`;
    if (structure.footer.address) {
      plainText += `${structure.footer.address}\n`;
    }
    if (structure.footer.unsubscribeText) {
      plainText += `\n${structure.footer.unsubscribeText}\n`;
    }

    return plainText;
  }
}

// Create and export a singleton instance
const emailTemplates = new EmailTemplates();
window.emailTemplates = emailTemplates; // Make it globally available
