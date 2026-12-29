import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Services from "./components/Services";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { cleanSiteUrl } from "./site-url";
import { workData } from "@/assets/assets";

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${cleanSiteUrl}/#person`,
        name: "Muhammad Azan Ali",
        alternateName: ["Azan", "Azan Ali", "Azan Ali Dev", "Azan Dev"],
        url: cleanSiteUrl,
        email: "mailto:work.azan.dev@gmail.com",
        jobTitle: "Full-Stack Developer",
        description:
          "Muhammad Azan Ali (Azan Ali Dev) is a Pakistan-based full-stack developer specializing in React, Next.js, Node.js, Express, MongoDB, SQLite, and Electron desktop applications.",
        address: {
          "@type": "PostalAddress",
          addressCountry: "PK",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "BS Computer Science (2023-2027)",
        },
        sameAs: [
          "https://github.com/Azan-Aly",
          "https://www.linkedin.com/in/azanaly/",
          "https://facebook.com/mr.azanaly",
          "https://www.instagram.com/mr.azan_aly",
        ],
        knowsAbout: [
          "Full-Stack Web Development",
          "React",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "MySQL",
          "SQLite",
          "Electron",
          "React Native",
          "RESTful APIs",
          "GraphQL",
          "TypeScript",
          "Tailwind CSS",
          "AI Application Integration",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${cleanSiteUrl}/#website`,
        url: cleanSiteUrl,
        name: "Azan Ali — Muhammad Azan Ali Portfolio",
        alternateName: ["Azan Ali", "Azan Ali Dev", "Azan"],
        description: "Official portfolio of Muhammad Azan Ali (Azan Ali Dev), Full-Stack Developer based in Pakistan.",
        publisher: {
          "@id": `${cleanSiteUrl}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${cleanSiteUrl}/#webpage`,
        url: cleanSiteUrl,
        name: "Muhammad Azan Ali (Azan Ali Dev) | Full-Stack Developer in Pakistan",
        isPartOf: {
          "@id": `${cleanSiteUrl}/#website`,
        },
        about: {
          "@id": `${cleanSiteUrl}/#person`,
        },
        mainEntity: {
          "@id": `${cleanSiteUrl}/#person`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${cleanSiteUrl}/#projects`,
        name: "Projects & Deployments by Muhammad Azan Ali (Azan Ali Dev)",
        itemListElement: workData.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.longDescription,
            applicationCategory: project.category || "WebApplication",
            operatingSystem: project.status === "Desktop" ? "Windows" : "Web",
            url: `${cleanSiteUrl}/work/${project.slug}`,
            ...(project.projectUrl ? { sameAs: project.projectUrl } : {}),
            author: {
              "@id": `${cleanSiteUrl}/#person`,
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="top">
        <Header />
        <About />
        <TechStack />
        <Services />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
