export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LandscapeDesigner",
    name: "SEQ Landscaping & Garden Maintenance",
    url: "https://seqlandscaping.base44.app",
    telephone: "0432404881",
    email: "samhindmarsh@seqlandscaping.net",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tarragindi",
      addressRegion: "QLD",
      postalCode: "4105",
      addressCountry: "AU",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$",
    areaServed: "Brisbane Southside, Greater Brisbane, Logan, Ipswich",
    sameAs: [
      "https://maps.app.goo.gl/BSSjyixBSvPesEku5",
      "https://www.facebook.com/SEQLandscapingandGM/",
      "https://www.instagram.com/seq_landscaping/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
