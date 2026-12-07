import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    telephone: profile.phone,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.locality,
      addressCountry: profile.country,
    },
    sameAs: [profile.linkedin, profile.github],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
