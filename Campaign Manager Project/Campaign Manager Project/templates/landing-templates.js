/**
 * Landing Page Templates for Campaign Manager
 * Provides pre-designed landing page templates optimized for lead generation
 */

class LandingTemplates {
  constructor() {
    this.templates = {
      hero: this.getHeroTemplate(),
      product: this.getProductTemplate(),
      service: this.getServiceTemplate(),
    };
  }

  /**
   * Get all landing page templates
   */
  getTemplates() {
    return [
      this.templates.hero,
      this.templates.product,
      this.templates.service,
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
   * Hero Template - Clean hero section with lead capture
   */
  getHeroTemplate() {
    return {
      id: "hero",
      name: "Hero Landing",
      description:
        "Clean hero-focused design perfect for product launches and lead generation",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmOGY5ZmEiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iNDAiIGhlaWdodD0iNTAiIGZpbGw9IiMwMDdiZmYiLz48cmVjdCB4PSI1NSIgeT0iMTUiIHdpZHRoPSI0MCIgaGVpZ2h0PSIzMCIgZmlsbD0id2hpdGUiIHN0cm9rZT0iIzAwN2JmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PHJlY3QgeD0iNSIgeT0iNjUiIHdpZHRoPSI5MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI2U5ZWNlZiIvPjx0ZXh0IHg9IjUwIiB5PSIxMTUiIGZpbGw9IiM2Yzc1N2QiIGZvbnQtc2l6ZT0iNyIgZm9udC1mYW1pbHk9IkFyaWFsIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5IZXJvPC90ZXh0Pjwvc3ZnPg==",
      config: {
        primaryColor: "#007bff",
        secondaryColor: "#6c757d",
        backgroundColor: "#ffffff",
        textColor: "#212529",
        headingColor: "#343a40",
        linkColor: "#007bff",
        borderColor: "#dee2e6",
        successColor: "#28a745",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        headingFontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        fontSize: "16px",
        lineHeight: "1.6",
      },
      layout: {
        containerMaxWidth: "1200px",
        sectionPadding: "80px 0",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      },
      structure: {
        navigation: {
          logo: "Your Logo",
          links: [
            { text: "Features", url: "#features" },
            { text: "About", url: "#about" },
            { text: "Contact", url: "#contact" },
          ],
        },
        hero: {
          title: "Transform Your Business Today",
          subtitle:
            "Join thousands of satisfied customers who have revolutionized their workflow with our innovative solution.",
          description:
            "Get started in minutes with our easy-to-use platform. No credit card required for your free trial.",
          ctaText: "Get Started Free",
          ctaUrl: "#signup",
          secondaryCtaText: "Learn More",
          secondaryCtaUrl: "#features",
          imageUrl: "",
          imageAlt: "Hero image",
          backgroundType: "solid", // solid, gradient, image
          backgroundValue: "#f8f9fa",
        },
        features: [
          {
            icon: "⚡",
            title: "Lightning Fast",
            description:
              "Experience blazing fast performance with our optimized platform.",
          },
          {
            icon: "🔒",
            title: "Secure & Safe",
            description:
              "Your data is protected with enterprise-grade security measures.",
          },
          {
            icon: "📊",
            title: "Analytics Dashboard",
            description:
              "Get detailed insights with our comprehensive analytics dashboard.",
          },
        ],
        leadForm: {
          enabled: true,
          title: "Start Your Free Trial",
          description: "Join over 10,000 users who trust our platform",
          position: "hero", // hero, section, footer
          fields: [
            {
              type: "text",
              name: "firstName",
              label: "First Name",
              placeholder: "Enter your first name",
              required: true,
            },
            {
              type: "text",
              name: "lastName",
              label: "Last Name",
              placeholder: "Enter your last name",
              required: false,
            },
            {
              type: "email",
              name: "email",
              label: "Email Address",
              placeholder: "Enter your email",
              required: true,
            },
            {
              type: "tel",
              name: "phone",
              label: "Phone Number",
              placeholder: "Enter your phone number",
              required: false,
            },
          ],
          submitText: "Start Free Trial",
          privacyText: "We respect your privacy. Unsubscribe at any time.",
          successMessage: "Thank you! We'll be in touch soon.",
          redirectUrl: "",
        },
        about: {
          title: "Why Choose Our Solution?",
          description:
            "We've helped thousands of businesses streamline their operations and increase productivity. Our platform is designed with your success in mind.",
          imageUrl: "",
          imageAlt: "About us",
          stats: [
            { number: "10K+", label: "Happy Customers" },
            { number: "99.9%", label: "Uptime" },
            { number: "24/7", label: "Support" },
          ],
        },
        testimonials: [
          {
            quote:
              "This platform has completely transformed how we manage our business. Highly recommended!",
            author: "Sarah Johnson",
            position: "CEO, Tech Startup",
            avatar: "",
          },
          {
            quote:
              "The customer support is outstanding and the features are exactly what we needed.",
            author: "Mike Chen",
            position: "Marketing Director",
            avatar: "",
          },
        ],
        footer: {
          company: "Your Company",
          description: "Building the future of business automation.",
          links: [
            { text: "Privacy Policy", url: "#privacy" },
            { text: "Terms of Service", url: "#terms" },
            { text: "Contact Us", url: "#contact" },
          ],
          socialLinks: [
            { platform: "twitter", url: "#", icon: "🐦" },
            { platform: "linkedin", url: "#", icon: "💼" },
            { platform: "facebook", url: "#", icon: "📘" },
          ],
        },
      },
    };
  }

  /**
   * Product Template - Product-focused landing page
   */
  getProductTemplate() {
    return {
      id: "product",
      name: "Product Showcase",
      description:
        "Product-focused design ideal for SaaS products and software launches",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmZmZmZmYiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iMjAiIGZpbGw9IiMyOGE3NDUiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxNSIgZmlsbD0iIzI4YTc0NSIgZmlsbC1vcGFjaXR5PSIwLjIiLz48cmVjdCB4PSIxNSIgeT0iNjAiIHdpZHRoPSI3MCIgaGVpZ2h0PSIyNSIgZmlsbD0iI2Y4ZjlmYSIgc3Ryb2tlPSIjMjhhNzQ1Ii8+PHJlY3QgeD0iMzUiIHk9Ijk1IiB3aWR0aD0iMzAiIGhlaWdodD0iMTAiIGZpbGw9IiMyOGE3NDUiIHJ4PSI1Ii8+PHRleHQgeD0iNTAiIHk9IjExNSIgZmlsbD0iIzZjNzU3ZCIgZm9udC1zaXplPSI2IiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlByb2R1Y3Q8L3RleHQ+PC9zdmc+",
      config: {
        primaryColor: "#28a745",
        secondaryColor: "#6c757d",
        backgroundColor: "#ffffff",
        textColor: "#212529",
        headingColor: "#343a40",
        linkColor: "#28a745",
        borderColor: "#dee2e6",
        successColor: "#28a745",
        fontFamily: "'Inter', sans-serif",
        headingFontFamily: "'Inter', sans-serif",
        fontSize: "16px",
        lineHeight: "1.6",
      },
      layout: {
        containerMaxWidth: "1200px",
        sectionPadding: "100px 0",
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
      },
      structure: {
        navigation: {
          logo: "ProductName",
          links: [
            { text: "Features", url: "#features" },
            { text: "Pricing", url: "#pricing" },
            { text: "Demo", url: "#demo" },
          ],
        },
        hero: {
          title: "The Ultimate Productivity Tool",
          subtitle:
            "Streamline your workflow and boost team productivity with our all-in-one platform.",
          description:
            "Trusted by over 50,000 teams worldwide. Start your free 14-day trial today.",
          ctaText: "Start Free Trial",
          ctaUrl: "#signup",
          secondaryCtaText: "Watch Demo",
          secondaryCtaUrl: "#demo",
          imageUrl: "",
          imageAlt: "Product dashboard",
          backgroundType: "gradient",
          backgroundValue: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        },
        features: [
          {
            icon: "🚀",
            title: "Boost Productivity",
            description:
              "Increase team efficiency by up to 40% with our intelligent automation.",
          },
          {
            icon: "📈",
            title: "Real-time Analytics",
            description:
              "Track performance with detailed analytics and reporting tools.",
          },
          {
            icon: "🔄",
            title: "Seamless Integration",
            description:
              "Connect with your favorite tools and streamline your workflow.",
          },
          {
            icon: "👥",
            title: "Team Collaboration",
            description:
              "Work together efficiently with built-in collaboration features.",
          },
          {
            icon: "🎯",
            title: "Goal Tracking",
            description:
              "Set and track goals with our intuitive goal management system.",
          },
          {
            icon: "🔐",
            title: "Enterprise Security",
            description:
              "Keep your data safe with bank-level security and compliance.",
          },
        ],
        leadForm: {
          enabled: true,
          title: "Get Started Today",
          description: "Join thousands of teams already using our platform",
          position: "section",
          fields: [
            {
              type: "text",
              name: "companyName",
              label: "Company Name",
              placeholder: "Enter your company name",
              required: true,
            },
            {
              type: "email",
              name: "workEmail",
              label: "Work Email",
              placeholder: "Enter your work email",
              required: true,
            },
            {
              type: "select",
              name: "teamSize",
              label: "Team Size",
              options: [
                { value: "1-10", text: "1-10 people" },
                { value: "11-50", text: "11-50 people" },
                { value: "51-200", text: "51-200 people" },
                { value: "200+", text: "200+ people" },
              ],
              required: true,
            },
            {
              type: "select",
              name: "industry",
              label: "Industry",
              options: [
                { value: "technology", text: "Technology" },
                { value: "finance", text: "Finance" },
                { value: "healthcare", text: "Healthcare" },
                { value: "education", text: "Education" },
                { value: "other", text: "Other" },
              ],
              required: false,
            },
          ],
          submitText: "Start Free Trial",
          privacyText: "Your information is secure and will never be shared.",
          successMessage: "Welcome aboard! Check your email for next steps.",
          redirectUrl: "",
        },
        about: {
          title: "Built for Modern Teams",
          description:
            "Our platform was designed from the ground up to meet the needs of today's distributed teams. With powerful features and intuitive design, we make productivity effortless.",
          imageUrl: "",
          imageAlt: "Team collaboration",
          stats: [
            { number: "50K+", label: "Active Teams" },
            { number: "1M+", label: "Projects Completed" },
            { number: "99.99%", label: "Uptime SLA" },
          ],
        },
        testimonials: [
          {
            quote:
              "This tool has revolutionized how our team collaborates. We're 3x more productive!",
            author: "Alex Rodriguez",
            position: "Product Manager, TechCorp",
            avatar: "",
          },
          {
            quote:
              "The best investment we've made for our team. ROI was immediate.",
            author: "Jennifer Liu",
            position: "CEO, StartupX",
            avatar: "",
          },
        ],
        footer: {
          company: "ProductName",
          description: "Empowering teams to achieve more, together.",
          links: [
            { text: "Privacy Policy", url: "#privacy" },
            { text: "Terms", url: "#terms" },
            { text: "Support", url: "#support" },
            { text: "API", url: "#api" },
          ],
          socialLinks: [
            { platform: "twitter", url: "#", icon: "🐦" },
            { platform: "linkedin", url: "#", icon: "💼" },
            { platform: "github", url: "#", icon: "🐙" },
          ],
        },
      },
    };
  }

  /**
   * Service Template - Service-based landing page
   */
  getServiceTemplate() {
    return {
      id: "service",
      name: "Service Provider",
      description:
        "Professional service-focused design perfect for agencies and consultants",
      thumbnail:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEwMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMjAiIGZpbGw9IiNmZmZmZmYiLz48cmVjdCB4PSI1IiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iMTUiIGZpbGw9IiNkYzM1NDUiLz48Y2lyY2xlIGN4PSIyNSIgY3k9IjM1IiByPSI4IiBmaWxsPSIjZGMzNTQ1IiBmaWxsLW9wYWNpdHk9IjAuMyIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iMzUiIHI9IjgiIGZpbGw9IiNkYzM1NDUiIGZpbGwtb3BhY2l0eT0iMC4zIi8+PGNpcmNsZSBjeD0iNzUiIGN5PSIzNSIgcj0iOCIgZmlsbD0iI2RjMzU0NSIgZmlsbC1vcGFjaXR5PSIwLjMiLz48cmVjdCB4PSIxNSIgeT0iNTUiIHdpZHRoPSI3MCIgaGVpZ2h0PSIzMCIgZmlsbD0iI2Y4ZjlmYSIgc3Ryb2tlPSIjZGMzNTQ1Ii8+PHJlY3QgeD0iMzUiIHk9Ijk1IiB3aWR0aD0iMzAiIGhlaWdodD0iMTAiIGZpbGw9IiNkYzM1NDUiIHJ4PSI1Ii8+PHRleHQgeD0iNTAiIHk9IjExNSIgZmlsbD0iIzZjNzU3ZCIgZm9udC1zaXplPSI2IiBmb250LWZhbWlseT0iQXJpYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlcnZpY2U8L3RleHQ+PC9zdmc+",
      config: {
        primaryColor: "#dc3545",
        secondaryColor: "#6c757d",
        backgroundColor: "#ffffff",
        textColor: "#212529",
        headingColor: "#343a40",
        linkColor: "#dc3545",
        borderColor: "#dee2e6",
        successColor: "#28a745",
        fontFamily: "'Lato', sans-serif",
        headingFontFamily: "'Playfair Display', serif",
        fontSize: "16px",
        lineHeight: "1.7",
      },
      layout: {
        containerMaxWidth: "1200px",
        sectionPadding: "80px 0",
        borderRadius: "6px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
      },
      structure: {
        navigation: {
          logo: "Your Agency",
          links: [
            { text: "Services", url: "#services" },
            { text: "Portfolio", url: "#portfolio" },
            { text: "About", url: "#about" },
            { text: "Contact", url: "#contact" },
          ],
        },
        hero: {
          title: "Expert Solutions for Your Business",
          subtitle:
            "We help ambitious companies achieve remarkable results through strategic consulting and expert implementation.",
          description:
            "With over 10 years of experience and 500+ successful projects, we're your trusted partner for growth.",
          ctaText: "Get Free Consultation",
          ctaUrl: "#consultation",
          secondaryCtaText: "View Portfolio",
          secondaryCtaUrl: "#portfolio",
          imageUrl: "",
          imageAlt: "Professional team",
          backgroundType: "solid",
          backgroundValue: "#f8f9fa",
        },
        features: [
          {
            icon: "💼",
            title: "Strategy Consulting",
            description:
              "Develop winning strategies tailored to your unique business challenges.",
          },
          {
            icon: "🎨",
            title: "Creative Design",
            description:
              "Create compelling designs that resonate with your target audience.",
          },
          {
            icon: "📱",
            title: "Digital Solutions",
            description:
              "Build modern digital experiences that drive engagement and results.",
          },
          {
            icon: "📊",
            title: "Data Analytics",
            description:
              "Leverage data insights to make informed business decisions.",
          },
          {
            icon: "🚀",
            title: "Growth Marketing",
            description:
              "Accelerate your growth with proven marketing strategies.",
          },
          {
            icon: "⚙️",
            title: "Process Optimization",
            description:
              "Streamline operations and improve efficiency across your organization.",
          },
        ],
        leadForm: {
          enabled: true,
          title: "Schedule Your Free Consultation",
          description: "Let's discuss how we can help your business grow",
          position: "section",
          fields: [
            {
              type: "text",
              name: "fullName",
              label: "Full Name",
              placeholder: "Enter your full name",
              required: true,
            },
            {
              type: "email",
              name: "email",
              label: "Email Address",
              placeholder: "Enter your email",
              required: true,
            },
            {
              type: "tel",
              name: "phone",
              label: "Phone Number",
              placeholder: "Enter your phone number",
              required: true,
            },
            {
              type: "text",
              name: "company",
              label: "Company",
              placeholder: "Enter your company name",
              required: false,
            },
            {
              type: "select",
              name: "serviceInterest",
              label: "Service Interest",
              options: [
                { value: "strategy", text: "Strategy Consulting" },
                { value: "design", text: "Creative Design" },
                { value: "digital", text: "Digital Solutions" },
                { value: "analytics", text: "Data Analytics" },
                { value: "marketing", text: "Growth Marketing" },
                { value: "optimization", text: "Process Optimization" },
              ],
              required: true,
            },
            {
              type: "textarea",
              name: "message",
              label: "Tell us about your project",
              placeholder: "Describe your needs and goals...",
              required: false,
            },
          ],
          submitText: "Book Consultation",
          privacyText: "We respect your privacy and will never spam you.",
          successMessage:
            "Thank you! We'll contact you within 24 hours to schedule your consultation.",
          redirectUrl: "",
        },
        about: {
          title: "Trusted by Industry Leaders",
          description:
            "For over a decade, we've partnered with forward-thinking companies to deliver exceptional results. Our team of experts combines strategic thinking with hands-on execution.",
          imageUrl: "",
          imageAlt: "Our team",
          stats: [
            { number: "500+", label: "Projects Delivered" },
            { number: "10+", label: "Years Experience" },
            { number: "98%", label: "Client Satisfaction" },
          ],
        },
        testimonials: [
          {
            quote:
              "Working with this team transformed our business. Their expertise and dedication are unmatched.",
            author: "David Kim",
            position: "Founder, InnovaCorp",
            avatar: "",
          },
          {
            quote:
              "The results speak for themselves. 300% growth in just 6 months. Highly recommended!",
            author: "Maria Gonzalez",
            position: "CMO, GrowthTech",
            avatar: "",
          },
        ],
        footer: {
          company: "Your Agency",
          description:
            "Transforming businesses through expert consultation and innovative solutions.",
          links: [
            { text: "Privacy Policy", url: "#privacy" },
            { text: "Terms of Service", url: "#terms" },
            { text: "Case Studies", url: "#cases" },
            { text: "Blog", url: "#blog" },
          ],
          socialLinks: [
            { platform: "linkedin", url: "#", icon: "💼" },
            { platform: "twitter", url: "#", icon: "🐦" },
            { platform: "instagram", url: "#", icon: "📷" },
          ],
        },
      },
    };
  }

  /**
   * Generate landing page HTML
   */
  generateLandingPageHTML(template, customData = {}) {
    const config = { ...template.config, ...customData.config };
    const structure = { ...template.structure, ...customData.structure };
    const layout = { ...template.layout, ...customData.layout };

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>${structure.hero.title}</title>
  <meta name="description" content="${structure.hero.subtitle}">
  
  <!-- Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
  
  <style>
    /* CSS Variables */
    :root {
      --primary-color: ${config.primaryColor};
      --secondary-color: ${config.secondaryColor};
      --background-color: ${config.backgroundColor};
      --text-color: ${config.textColor};
      --heading-color: ${config.headingColor};
      --link-color: ${config.linkColor};
      --border-color: ${config.borderColor};
      --success-color: ${config.successColor};
      --font-family: ${config.fontFamily};
      --heading-font-family: ${config.headingFontFamily};
      --font-size: ${config.fontSize};
      --line-height: ${config.lineHeight};
      --container-max-width: ${layout.containerMaxWidth};
      --section-padding: ${layout.sectionPadding};
      --border-radius: ${layout.borderRadius};
      --box-shadow: ${layout.boxShadow};
    }

    /* Reset and Base Styles */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: var(--font-family);
      font-size: var(--font-size);
      line-height: var(--line-height);
      color: var(--text-color);
      background-color: var(--background-color);
    }

    /* Container */
    .container {
      max-width: var(--container-max-width);
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Typography */
    h1, h2, h3, h4, h5, h6 {
      font-family: var(--heading-font-family);
      color: var(--heading-color);
      line-height: 1.2;
      margin-bottom: 1rem;
    }

    h1 { font-size: 3rem; font-weight: 700; }
    h2 { font-size: 2.5rem; font-weight: 600; }
    h3 { font-size: 2rem; font-weight: 600; }
    h4 { font-size: 1.5rem; font-weight: 500; }

    p { margin-bottom: 1rem; }
    
    a {
      color: var(--link-color);
      text-decoration: none;
      transition: all 0.3s ease;
    }

    a:hover {
      opacity: 0.8;
    }

    /* Buttons */
    .btn {
      display: inline-block;
      padding: 16px 32px;
      border-radius: var(--border-radius);
      font-weight: 600;
      text-align: center;
      text-decoration: none;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
    }

    .btn-primary {
      background-color: var(--primary-color);
      color: white;
    }

    .btn-primary:hover {
      background-color: var(--primary-color);
      opacity: 0.9;
      transform: translateY(-2px);
    }

    .btn-secondary {
      background-color: transparent;
      color: var(--primary-color);
      border: 2px solid var(--primary-color);
    }

    .btn-secondary:hover {
      background-color: var(--primary-color);
      color: white;
    }

    /* Sections */
    section {
      padding: var(--section-padding);
    }

    /* Navigation */
    .navbar {
      background-color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .nav-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 20px;
      max-width: var(--container-max-width);
      margin: 0 auto;
    }

    .logo {
      font-weight: 700;
      font-size: 1.5rem;
      color: var(--primary-color);
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: 2rem;
    }

    .nav-links a {
      color: var(--text-color);
      font-weight: 500;
    }

    /* Hero Section */
    .hero {
      background: ${this.generateBackgroundCSS(structure.hero)};
      padding: 120px 0 80px;
      min-height: 80vh;
      display: flex;
      align-items: center;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .hero-text h1 {
      font-size: 3.5rem;
      margin-bottom: 1.5rem;
    }

    .hero-text .subtitle {
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
      color: var(--secondary-color);
    }

    .hero-text .description {
      margin-bottom: 2rem;
      color: var(--secondary-color);
    }

    .hero-cta {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .hero-form {
      background: white;
      padding: 2rem;
      border-radius: var(--border-radius);
      box-shadow: var(--box-shadow);
    }

    /* Features Section */
    .features {
      background: #f8f9fa;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: var(--border-radius);
      box-shadow: var(--box-shadow);
      text-align: center;
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    /* Form Styles */
    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: var(--heading-color);
    }

    .form-control {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid var(--border-color);
      border-radius: var(--border-radius);
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-control:focus {
      outline: none;
      border-color: var(--primary-color);
    }

    .form-control.error {
      border-color: #dc3545;
    }

    select.form-control {
      cursor: pointer;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 100px;
    }

    .form-help {
      font-size: 0.875rem;
      color: var(--secondary-color);
      margin-top: 0.5rem;
    }

    .form-error {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }

    /* Stats */
    .stats {
      display: flex;
      justify-content: space-around;
      margin-top: 3rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }

    .stat-label {
      font-size: 1rem;
      color: var(--secondary-color);
    }

    /* Testimonials */
    .testimonials {
      background: #f8f9fa;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }

    .testimonial-card {
      background: white;
      padding: 2rem;
      border-radius: var(--border-radius);
      box-shadow: var(--box-shadow);
    }

    .testimonial-quote {
      font-style: italic;
      margin-bottom: 1.5rem;
      font-size: 1.125rem;
    }

    .testimonial-author {
      font-weight: 600;
      color: var(--heading-color);
    }

    .testimonial-position {
      color: var(--secondary-color);
      font-size: 0.875rem;
    }

    /* Footer */
    .footer {
      background: var(--heading-color);
      color: white;
      padding: 3rem 0 1rem;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .footer-links a {
      color: #adb5bd;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .social-links a {
      display: inline-block;
      width: 40px;
      height: 40px;
      background: var(--primary-color);
      color: white;
      text-align: center;
      line-height: 40px;
      border-radius: 50%;
      text-decoration: none;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .hero-text h1 {
        font-size: 2.5rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .testimonials-grid {
        grid-template-columns: 1fr;
      }

      .stats {
        flex-direction: column;
        gap: 2rem;
      }

      .hero-cta {
        justify-content: center;
      }
    }

    /* Success Message */
    .success-message {
      background: var(--success-color);
      color: white;
      padding: 1rem;
      border-radius: var(--border-radius);
      margin-bottom: 1rem;
      display: none;
    }

    .success-message.show {
      display: block;
    }
  </style>
</head>

<body>
  <!-- Navigation -->
  <nav class="navbar">
    <div class="nav-container">
      <div class="logo">${structure.navigation.logo}</div>
      <ul class="nav-links">
        ${structure.navigation.links
          .map((link) => `<li><a href="${link.url}">${link.text}</a></li>`)
          .join("")}
      </ul>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <h1>${structure.hero.title}</h1>
          <p class="subtitle">${structure.hero.subtitle}</p>
          <p class="description">${structure.hero.description}</p>
          <div class="hero-cta">
            <a href="${structure.hero.ctaUrl}" class="btn btn-primary">${
      structure.hero.ctaText
    }</a>
            <a href="${
              structure.hero.secondaryCtaUrl
            }" class="btn btn-secondary">${structure.hero.secondaryCtaText}</a>
          </div>
        </div>
        ${
          structure.leadForm.enabled && structure.leadForm.position === "hero"
            ? this.generateFormHTML(structure.leadForm)
            : ""
        }
        ${
          structure.hero.imageUrl
            ? `<div class="hero-image"><img src="${structure.hero.imageUrl}" alt="${structure.hero.imageAlt}" style="width: 100%; border-radius: var(--border-radius);"></div>`
            : ""
        }
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="features" id="features">
    <div class="container">
      <h2 style="text-align: center; margin-bottom: 1rem;">Features</h2>
      <div class="features-grid">
        ${structure.features
          .map(
            (feature) => `
          <div class="feature-card">
            <div class="feature-icon">${feature.icon}</div>
            <h4>${feature.title}</h4>
            <p>${feature.description}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Lead Form Section -->
  ${
    structure.leadForm.enabled && structure.leadForm.position === "section"
      ? `
    <section class="lead-form-section" style="background: var(--background-color);">
      <div class="container">
        <div style="max-width: 600px; margin: 0 auto;">
          ${this.generateFormHTML(structure.leadForm)}
        </div>
      </div>
    </section>
  `
      : ""
  }

  <!-- About Section -->
  <section class="about" id="about">
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <h2>${structure.about.title}</h2>
          <p>${structure.about.description}</p>
          <div class="stats">
            ${structure.about.stats
              .map(
                (stat) => `
              <div class="stat-item">
                <div class="stat-number">${stat.number}</div>
                <div class="stat-label">${stat.label}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        ${
          structure.about.imageUrl
            ? `<div class="hero-image"><img src="${structure.about.imageUrl}" alt="${structure.about.imageAlt}" style="width: 100%; border-radius: var(--border-radius);"></div>`
            : ""
        }
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section class="testimonials">
    <div class="container">
      <h2 style="text-align: center; margin-bottom: 1rem;">What Our Clients Say</h2>
      <div class="testimonials-grid">
        ${structure.testimonials
          .map(
            (testimonial) => `
          <div class="testimonial-card">
            <p class="testimonial-quote">"${testimonial.quote}"</p>
            <div class="testimonial-author">${testimonial.author}</div>
            <div class="testimonial-position">${testimonial.position}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div>
          <h4>${structure.footer.company}</h4>
          <p>${structure.footer.description}</p>
          <div class="social-links">
            ${structure.footer.socialLinks
              .map((social) => `<a href="${social.url}">${social.icon}</a>`)
              .join("")}
          </div>
        </div>
        <div>
          <div class="footer-links">
            ${structure.footer.links
              .map((link) => `<a href="${link.url}">${link.text}</a>`)
              .join("")}
          </div>
        </div>
      </div>
      <div style="text-align: center; padding-top: 2rem; border-top: 1px solid #495057;">
        <p>&copy; 2024 ${structure.footer.company}. All rights reserved.</p>
      </div>
    </div>
  </footer>

  <!-- JavaScript -->
  <script>
    // Form submission handling
    document.addEventListener('DOMContentLoaded', function() {
      const leadForm = document.getElementById('leadForm');
      if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
          e.preventDefault();
          
          // Simple form validation
          const formData = new FormData(leadForm);
          const data = Object.fromEntries(formData.entries());
          
          // Show success message
          const successMsg = document.getElementById('successMessage');
          if (successMsg) {
            successMsg.classList.add('show');
            leadForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
              successMsg.classList.remove('show');
            }, 5000);
          }
          
          // Here you would typically send the data to your server
          console.log('Form submitted:', data);
        });
      }
      
      // Smooth scrolling for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      });
    });
  </script>
</body>
</html>`;
  }

  /**
   * Generate background CSS based on hero configuration
   */
  generateBackgroundCSS(hero) {
    switch (hero.backgroundType) {
      case "gradient":
        return hero.backgroundValue;
      case "image":
        return `url('${hero.backgroundValue}') center/cover no-repeat`;
      default:
        return hero.backgroundValue || "#f8f9fa";
    }
  }

  /**
   * Generate form HTML
   */
  generateFormHTML(leadForm) {
    return `
      <div class="hero-form">
        <h3>${leadForm.title}</h3>
        <p style="margin-bottom: 2rem; color: var(--secondary-color);">${
          leadForm.description
        }</p>
        
        <div class="success-message" id="successMessage">
          ${leadForm.successMessage}
        </div>
        
        <form id="leadForm">
          ${leadForm.fields
            .map((field) => {
              switch (field.type) {
                case "select":
                  return `
                  <div class="form-group">
                    <label class="form-label">${field.label}${
                    field.required ? " *" : ""
                  }</label>
                    <select name="${field.name}" class="form-control" ${
                    field.required ? "required" : ""
                  }>
                      <option value="">Select ${field.label}</option>
                      ${field.options
                        .map(
                          (option) =>
                            `<option value="${option.value}">${option.text}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                `;
                case "textarea":
                  return `
                  <div class="form-group">
                    <label class="form-label">${field.label}${
                    field.required ? " *" : ""
                  }</label>
                    <textarea name="${
                      field.name
                    }" class="form-control" placeholder="${
                    field.placeholder
                  }" ${field.required ? "required" : ""}></textarea>
                  </div>
                `;
                default:
                  return `
                  <div class="form-group">
                    <label class="form-label">${field.label}${
                    field.required ? " *" : ""
                  }</label>
                    <input type="${field.type}" name="${
                    field.name
                  }" class="form-control" placeholder="${field.placeholder}" ${
                    field.required ? "required" : ""
                  }>
                  </div>
                `;
              }
            })
            .join("")}
          
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
            ${leadForm.submitText}
          </button>
          
          <p class="form-help" style="text-align: center; margin-top: 1rem;">
            ${leadForm.privacyText}
          </p>
        </form>
      </div>
    `;
  }

  /**
   * Get default landing page configuration
   */
  getDefaultConfig() {
    return this.templates.hero.config;
  }

  /**
   * Create custom landing page from structure
   */
  createCustomLandingPage(structure, config, layout) {
    return {
      id: `custom-${Date.now()}`,
      name: "Custom Landing Page",
      description: "Custom landing page template",
      config: { ...this.getDefaultConfig(), ...config },
      layout: { ...this.templates.hero.layout, ...layout },
      structure: structure,
    };
  }

  /**
   * Validate landing page structure
   */
  validateLandingPageStructure(structure) {
    const errors = [];

    if (!structure.hero || !structure.hero.title) {
      errors.push("Landing page must have a hero section with a title");
    }

    if (
      !structure.features ||
      !Array.isArray(structure.features) ||
      structure.features.length === 0
    ) {
      errors.push("Landing page must have at least one feature");
    }

    if (structure.leadForm && structure.leadForm.enabled) {
      if (
        !structure.leadForm.fields ||
        structure.leadForm.fields.length === 0
      ) {
        errors.push("Lead form must have at least one field");
      }

      const hasEmail = structure.leadForm.fields.some(
        (field) => field.type === "email"
      );
      if (!hasEmail) {
        errors.push("Lead form should include an email field");
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

// Create and export a singleton instance
const landingTemplates = new LandingTemplates();
window.landingTemplates = landingTemplates; // Make it globally available
