const seo = [
  // {
  //     "slugName": "/services/app-development-company-in-hyderabad",
  //     "title": "Top iOS & Android App Development Company in Hyderabad | Abilio",
  //     "description": "Abilio is the leading app development company in Hyderabad, specializing in custom, scalable mobile app development for iOS and Android platforms",

  // },
  {
    slugName: "/services/app-development-company-in-hyderabad",
    title: "Top iOS & Android App Development Company in Hyderabad | Abilio",
    description: "Abilio is the leading app development company in Hyderabad, specializing in custom, scalable mobile app development for iOS and Android platforms.",
    productSchema: {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Mobile App Development Service",
      "image": "https://abilioit.com/assets/images/app-dev-service-banner.jpg",
      "description": "Abilio IT Solutions offers top-notch mobile app development services in Hyderabad, specializing in iOS, Android, and cross-platform apps to drive business growth through innovation.",
      "brand": {
        "@type": "Organization",
        "name": "Abilio IT Solutions Pvt. Ltd."
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "INR",
        "price": 29999,
        "availability": "https://schema.org/InStock",
        "url": "https://abilioit.com/services/app-development-company-in-hyderabad"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://abilioit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://abilioit.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "App Development Company in Hyderabad",
          "item": "https://abilioit.com/services/app-development-company-in-hyderabad"
        }
      ]
    },
    faqSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which platforms do you develop apps for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We develop native apps for iOS and Android, as well as cross-platform apps using Flutter and React Native."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer UI/UX design along with app development?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we offer end-to-end solutions including UI/UX design, app development, testing, and deployment."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to develop a mobile app?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The timeline varies depending on features and complexity, but generally takes between 4 to 8 weeks."
          }
        }
      ]
    },
    localBusinessSchema: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "image": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
        "addressLocality": "Madhapur",
        "addressRegion": "Telangana",
        "postalCode": "500081",
        "addressCountry": "IN"
      },
      "telephone": "+91-9000133018",
      "url": "https://abilioit.com",
      "openingHours": [
        "Monday 10:00-18:00",
        "Tuesday 10:00-18:00",
        "Wednesday 10:00-18:00",
        "Thursday 10:00-18:00",
        "Friday 10:00-18:00",
        "Saturday 10:00-18:00"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      }
    },
    organizationSchema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "url": "https://abilioit.com",
      "logo": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9000133018",
        "contactType": "Customer Service",
        "areaServed": "IN"
      },
      "sameAs": [
        "https://www.facebook.com/abilioitsolutions/",
        "https://www.instagram.com/abilio_it_solutions/",
        "https://www.threads.net/@abilio_it_solutions",
        "https://www.linkedin.com/company/abilioit-solutions/",
        "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
      ]
    }
  },

  // {
  //   "slugName": "/services/web-design-development-services",
  //   "title": "Best Web Design and Web Development Services in Hyderabad",
  //   "description": "Abilio provides top-notch web design and development services, building customized, SEO-friendly, and user-friendly websites to enhance your online presence.",
  // },
  {
    "slugName": "/services/web-design-development-services",
    "title": "Best Web Design and Web Development Services in Hyderabad",
    "description": "Abilio provides top-notch web design and development services, building customized, SEO-friendly, and user-friendly websites to enhance your online presence.",
    "organizationSchema": {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "url": "https://abilioit.com/",
      "logo": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
      "description": "Abilio IT Solutions is a leading IT services company in Hyderabad, providing mobile app development, digital marketing, and web development services. We help businesses grow online with innovative IT solutions.",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9000133018",
        "contactType": "Customer Service",
        "areaServed": "IN",
        "availableLanguage": "English"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
        "addressLocality": "Madhapur",
        "addressRegion": "Telangana",
        "postalCode": "500081",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.facebook.com/abilioitsolutions/",
        "https://www.instagram.com/abilio_it_solutions/",
        "https://www.threads.net/@abilio_it_solutions",
        "https://www.linkedin.com/company/abilioit-solutions/",
        "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      },
      "serviceArea": {
        "@type": "Place",
        "name": "Hyderabad",
        "areaServed": "IN"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://abilioit.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://abilioit.com/services"
        }
      ]
    },
    "localBusinessSchema": {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "image": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
        "addressLocality": "Madhapur",
        "addressRegion": "Telangana",
        "postalCode": "500081",
        "addressCountry": "IN"
      },
      "telephone": "+91-9000133018",
      "url": "https://abilioit.com",
      "openingHours": [
        "Monday 10:00-18:00",
        "Tuesday 10:00-18:00",
        "Wednesday 10:00-18:00",
        "Thursday 10:00-18:00",
        "Friday 10:00-18:00",
        "Saturday 10:00-18:00"
      ],
      "sameAs": [
        "https://www.facebook.com/abilioitsolutions/",
        "https://www.instagram.com/abilio_it_solutions/",
        "https://www.threads.net/@abilio_it_solutions",
        "https://www.linkedin.com/company/abilioit-solutions/",
        "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      }
    },
    "websiteSchema": {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://abilioit.com/",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "description": "Abilio IT Solutions provides cutting-edge IT services in Hyderabad including mobile app development, digital marketing, and web development.",
      "publisher": {
        "@type": "Organization",
        "name": "Abilio IT Solutions Pvt. Ltd."
      },
      "sameAs": [
        "https://www.facebook.com/abilioitsolutions/",
        "https://www.instagram.com/abilio_it_solutions/",
        "https://www.threads.net/@abilio_it_solutions",
        "https://www.linkedin.com/company/abilioit-solutions/",
        "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
      ]
    }
  },

  // {
  //     "slugName": "/services/digital-marketing-agency-in-hyderabad",
  //     "title": "Digital Marketing Agency in Hyderabad | Abilio - SEO, PPC & Social Media Experts",
  //     "description": "Abilio is a top digital marketing agency in Hyderabad,India,offering expert SEO,SMM,Google Ads (PPC),content marketing,and more.We help businesses grow online,boost visibility,generate leads,and maximize ROI.Contact us today!",
  // },
  {
    "slugName": "/services/digital-marketing-agency-in-hyderabad",
    "title": "Digital Marketing Agency in Hyderabad | Abilio - SEO, PPC & Social Media Experts",
    "description": "Abilio is a top digital marketing agency in Hyderabad, India, offering expert SEO, SMM, Google Ads (PPC), content marketing, and more. We help businesses grow online, boost visibility, generate leads, and maximize ROI. Contact us today!",
    "productSchema": {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Digital Marketing Service",
      "image": "https://abilioit.com/assets/images/digital-marketing-banner.jpg",
      "description": "Abilio IT Solutions offers professional digital marketing services in Hyderabad, including SEO, PPC, social media marketing, and content marketing to help your business grow online.",
      "brand": {
        "@type": "Organization",
        "name": "Abilio IT Solutions Pvt. Ltd."
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "INR",
        "price": 19999,
        "availability": "https://schema.org/InStock",
        "url": "https://abilioit.com/services/digital-marketing-agency-in-hyderabad"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://abilioit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://abilioit.com/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Digital Marketing Company in Hyderabad",
          "item": "https://abilioit.com/services/digital-marketing-company-in-hyderabad"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What digital marketing services do you offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer SEO, social media marketing, Google Ads, content marketing, email campaigns, and performance analytics."
          }
        },
        {
          "@type": "Question",
          "name": "How do you measure the success of a campaign?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We track KPIs like website traffic, conversions, click-through rates, and ROI using tools like Google Analytics and Ads Manager."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to see results from digital marketing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SEO results can take 3–6 months, while paid campaigns like Google Ads show results within days to weeks."
          }
        }
      ]
    },
    "localBusinessSchema": {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "image": "https://abilioit.com/logo.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
        "addressLocality": "Madhapur",
        "addressRegion": "Telangana",
        "postalCode": "500081",
        "addressCountry": "IN"
      },
      "telephone": "+91-9000133018",
      "url": "https://abilioit.com",
      "openingHours": "Mo-Sa 10:00-18:00",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "252"
      }
    },
    "organizationSchema": {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Abilio IT Solutions Pvt. Ltd.",
      "url": "https://abilioit.com",
      "logo": "https://abilioit.com/logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9000133018",
        "contactType": "Customer Service",
        "areaServed": "IN"
      },
      "sameAs": [
        "https://www.facebook.com/abilioitsolutions/",
        "https://www.instagram.com/abilio_it_solutions/",
        "https://www.threads.net/@abilio_it_solutions",
        "https://www.linkedin.com/company/abilioit-solutions/",
        "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
      ]
    }
  },

  {
    "slugName": "/services/ui-ux-design-company-in-hyderabad",
    "title": "UI UX design company in hyderabad | Abilio",
    "description": "Abilio is a leading UI/UX design company in Hyderabad, offering creative and functional design solutions for website and mobile apps.",
  },
  {
    "slugName": "/services/staff-augmentation",
    "title": "Top Workforce Enhancement & IT Staff Augmentation Services | Abilio",
    "description": " Abilio IT Solutions,we offer tailored IT staff augmentation and SAP consulting services, providing top-tier talent for your organization's growth, efficiency, and success. ",
  },
  {
    "slugName": "/services/ai-ml-development-services",
    "title": "AI/ML Development Services in Hyderabad",
    "description": " Unlock the power of innovation with Abilio’s AI ML Development Services — delivering customized, scalable AI and machine learning solutions to transform your business.",
  },
  {
    "slugName": "/services/Sap-consulting-company",
    "title": "Sap Consulting Company in Hyderabad",
    "description": "In a world where every detail counts, and efficiency is the new currency, aligning with an industry leading SAP consulting company is a strategic imperative.",
  },
]


export default seo