import { siteConfig } from "@/config/site";
import { services, type ServiceItem } from "@/data/services";
import { locations, type LocationItem } from "@/data/locations";
import { homeFaqs } from "@/data/content";
import type { BlogPost } from "@/data/blog";

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutomotiveBusiness", "EmergencyService", "AutoRepair"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: siteConfig.fullName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo.jpg`,
        image: `${siteConfig.url}/images/hero-highway-rescue.jpg`,
        telephone: "+91-76689-66708",
        email: siteConfig.email,
        priceRange: "₹₹",
        description:
          "24×7 Pan-India Car Roadside Assistance, Flatbed Towing, Battery Jump Start, Emergency Fuel Delivery, Flat Tyre Repair, Car Key Lockout & Mobile Mechanic across 500+ Indian Cities and National Highways.",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.headquarters.streetAddress,
          addressLocality: siteConfig.headquarters.addressLocality,
          addressRegion: siteConfig.headquarters.addressRegion,
          postalCode: siteConfig.headquarters.postalCode,
          addressCountry: siteConfig.headquarters.addressCountry,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        areaServed: [
          { "@type": "Country", name: "India" },
          ...locations.map((loc) => ({
            "@type": loc.type === "city" ? "City" : "Place",
            name: loc.name,
          })),
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "1480",
          bestRating: "5",
          worstRating: "1",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "24×7 Pan-India Roadside Assistance Services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              url: `${siteConfig.url}/services/${service.slug}`,
              description: service.summary,
            },
          })),
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-76689-66708",
          contactType: "emergency roadside assistance",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
          hoursAvailable: "Mo-Su 00:00-23:59",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.shortTagline,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.shortTitle,
        description: service.description,
        url: `${siteConfig.url}/services/${service.slug}`,
        image: `${siteConfig.url}${service.image}`,
        provider: {
          "@type": "AutomotiveBusiness",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          telephone: "+91-76689-66708",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: "+91-76689-66708",
            contactType: "emergency",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: `${siteConfig.url}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };
}

export function buildLocationJsonLd(location: LocationItem) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutomotiveBusiness", "EmergencyService"],
        name: `${siteConfig.name} — ${location.shortName}`,
        url: `${siteConfig.url}/locations/${location.slug}`,
        telephone: "+91-76689-66708",
        description: location.seoDescription,
        image: `${siteConfig.url}/images/hero-highway-rescue.jpg`,
        areaServed: {
          "@type": location.type === "city" ? "City" : "Place",
          name: location.name,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations & Highways",
            item: `${siteConfig.url}/locations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: location.shortName,
            item: `${siteConfig.url}/locations/${location.slug}`,
          },
        ],
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seoDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: {
          "@type": "Organization",
          name: post.author,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/images/logo.jpg`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteConfig.url}/blog/${post.slug}`,
        },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ]),
    ],
  };
}
