import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'service';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType?: string;
    providerName?: string;
    areaServed?: string;
  };
  customSchema?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
  title = "Uchetech Studios | Website Designer in Abuja | Web Design Company Nigeria",
  description = "Uchetech Studios is a web design and technology company in Abuja helping businesses, churches, schools and organizations build professional websites, software, brands and AI-powered solutions.",
  keywords = "Web Design Abuja, Website Designer in Abuja, Web Development Abuja, Software Development Abuja, Branding Abuja, Graphic Design Abuja, AI Solutions Nigeria, Business Consulting Abuja, Uchetech Studios",
  author = "Ikechukwu Uche Jemimah",
  image = "https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg",
  url,
  type = "website",
  noIndex = false,
  breadcrumbs,
  faqs,
  serviceSchema,
  customSchema
}) => {
  let locationPath = '/';
  try {
    const location = useLocation();
    locationPath = location.pathname;
  } catch {
    // fallback if outside router context
  }

  // Derive precise canonical URL as a strictly single string
  let canonicalUrl = "https://www.uchetechstudiosng.com.ng/";
  if (typeof url === 'string' && url.trim().length > 0) {
    const cleanUrl = url.trim();
    if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
      canonicalUrl = cleanUrl;
    } else {
      canonicalUrl = `https://www.uchetechstudiosng.com.ng${cleanUrl.startsWith('/') ? cleanUrl : `/${cleanUrl}`}`;
    }
  } else {
    canonicalUrl = locationPath === '/' 
      ? "https://www.uchetechstudiosng.com.ng/" 
      : `https://www.uchetechstudiosng.com.ng${locationPath}`;
  }

  // DOM level guarantee: Exactly one canonical link exists with the exact single string URL
  React.useEffect(() => {
    try {
      const canonicalLinks = document.querySelectorAll("link[rel='canonical']");
      if (canonicalLinks.length > 1) {
        canonicalLinks.forEach((link, idx) => {
          if (idx > 0) link.remove();
        });
      }
      let mainCanonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
      if (mainCanonical) {
        mainCanonical.setAttribute('href', canonicalUrl);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', canonicalUrl);
        document.head.appendChild(link);
      }
    } catch {
      // Safe fallback
    }
  }, [canonicalUrl]);

  const siteTitle = title.includes("Uchetech Studios") ? title : `${title} | Uchetech Studios`;

  // Base Organization / LocalBusiness Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Uchetech Studios",
    "alternateName": "Uchetech Studiosng",
    "image": image,
    "logo": "https://www.uchetechstudiosng.com.ng/logo.png",
    "@id": canonicalUrl,
    "url": canonicalUrl,
    "telephone": "+2347040996704",
    "email": CONTACT_INFO?.email || "ikechukwu.jemimah@gmail.com",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Abuja",
      "addressRegion": "Federal Capital Territory",
      "addressCountry": "NG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 9.0765,
      "longitude": 7.3986
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Abuja"
      },
      {
        "@type": "Country",
        "name": "Nigeria"
      }
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://x.com/UchetechStudios",
      "https://www.facebook.com/ikechukwu.uchejeminah",
      "https://www.instagram.com/uchetech_studiosng?igsh=MXkxbXhjZmE2d2ZtMw=="
    ]
  };

  // Breadcrumbs schema
  const breadcrumbsSchema = breadcrumbs && breadcrumbs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `https://www.uchetechstudiosng.com.ng${item.url}`
    }))
  } : null;

  // FAQ Schema
  const faqSchema = faqs && faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  // Service Schema
  const serviceDetailSchema = serviceSchema ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceSchema.name,
    "description": serviceSchema.description,
    "serviceType": serviceSchema.serviceType || serviceSchema.name,
    "provider": {
      "@type": "ProfessionalService",
      "name": serviceSchema.providerName || "Uchetech Studios",
      "url": "https://www.uchetechstudiosng.com.ng"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": serviceSchema.areaServed || "Abuja, Nigeria"
    }
  } : null;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />

      {/* Open Graph / Facebook */}
      <meta key="og:type" property="og:type" content={type} />
      <meta key="og:url" property="og:url" content={canonicalUrl} />
      <meta key="og:title" property="og:title" content={siteTitle} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:image" property="og:image" content={image} />

      {/* Twitter */}
      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:url" name="twitter:url" content={canonicalUrl} />
      <meta key="twitter:title" name="twitter:title" content={siteTitle} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={image} />

      {/* Canonical URL */}
      <link key="canonical" rel="canonical" href={canonicalUrl} />

      {/* Favicon / Brand Icons for Googlebot & AI Search Crawlers */}
      <link key="fav-shortcut" rel="shortcut icon" href="/favicon.ico" />
      <link key="fav-svg" rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link key="fav-ico" rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link key="fav-32" rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link key="fav-16" rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link key="fav-48" rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
      <link key="fav-96" rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
      <link key="fav-apple" rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      {/* Structured Data Scripts */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>

      {breadcrumbsSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbsSchema)}
        </script>
      )}

      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}

      {serviceDetailSchema && (
        <script type="application/ld+json">
          {JSON.stringify(serviceDetailSchema)}
        </script>
      )}

      {customSchema && (
        <script type="application/ld+json">
          {JSON.stringify(customSchema)}
        </script>
      )}
    </Helmet>
  );
};

