import { projects } from "@/data/projects";
import { books } from "@/data/books";
import { resume } from "@/data/resume";

const SITE = "https://www.abukowsar.site";

/** schema.org data so search engines understand who the site is about. */
export default function StructuredData() {
  const person = {
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: "Engr Abu Kowsar",
    alternateName: "Abu Kowsar",
    honorificPrefix: "Engr",
    jobTitle: "Technical Project Manager",
    description: resume.summary,
    url: SITE,
    image: `${SITE}/opengraph-image`,
    email: "mailto:abu.kowsar@doict.gov.bd",
    worksFor: {
      "@type": "GovernmentOrganization",
      name: "Department of ICT, ICT Division, Ministry of Posts, Telecommunications and IT",
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    },
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Islamic University, Bangladesh" },
      { "@type": "EducationalOrganization", name: "Bangladesh Computer Council (BCC)" },
    ],
    hasCredential: resume.certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
    knowsAbout: [
      "Project Management",
      "Agile",
      "Scrum",
      "Digital Transformation",
      "GovTech",
      "Artificial Intelligence",
      "Cyber Security",
      "Risk Management",
    ],
    sameAs: [
      "https://www.linkedin.com/in/abukowsar/",
      "https://www.facebook.com/engabukowsar",
      "https://www.instagram.com/engabukowsar/",
      "https://x.com/abukowsar",
      "https://www.youtube.com/channel/UCKNcf0Bz0ZhaLS-qGLSEpUw",
    ],
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Engr Abu Kowsar",
        inLanguage: "en",
        publisher: { "@id": `${SITE}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE}/#profile`,
        url: SITE,
        name: "Engr Abu Kowsar — Technical Project Manager (PMP, PMI-ACP)",
        mainEntity: { "@id": `${SITE}/#person` },
        isPartOf: { "@id": `${SITE}/#website` },
      },
      {
        "@type": "ItemList",
        name: "Projects led by Engr Abu Kowsar",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: p.title, description: p.summary, dateCreated: p.year },
        })),
      },
      ...books.map((b) => ({
        "@type": "Book",
        name: b.title,
        alternativeHeadline: b.subtitle,
        description: b.description,
        genre: b.category,
        author: { "@id": `${SITE}/#person` },
        url: `${SITE}/books#${b.slug}`,
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to avoid closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
