import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  url?: string;
  type?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title = "Uchetech Studiosng | Engineering Digital Success",
  description = "Engineering digital success for Wedding Planners, Fashion Brands, and Educational SMEs through branding, development, and strategic growth.",
  keywords = "Uchetech Studiosng, digital agency, web development, branding, wedding planners, fashion brands, SMEs growth, Nigeria digital agency",
  author = "Engr. Ikechukwu",
  image = "https://i.ibb.co/Ndz12Cf1/464676781-1740688160080191-5274370580317505912-n.jpg",
  url = "https://uchetech-studiosng.vercel.app",
  type = "website"
}) => {
  const siteTitle = title.includes("Uchetech Studiosng") ? title : `${title} | Uchetech Studiosng`;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Uchetech Studiosng",
          "image": image,
          "@id": url,
          "url": url,
          "telephone": "+2347040996704",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Lagos, Nigeria",
            "addressLocality": "Lagos",
            "addressRegion": "Lagos",
            "postalCode": "100001",
            "addressCountry": "NG"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 6.5244,
            "longitude": 3.3792
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "09:00",
            "closes": "17:00"
          },
          "sameAs": [
            "https://www.instagram.com/uchetechstudiosng",
            "https://www.linkedin.com/company/uchetechstudiosng"
          ]
        })}
      </script>
    </Helmet>
  );
};
