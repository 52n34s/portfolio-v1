export default function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://steffendoesthings.com/#steffen",
        name: "Steffen Giebler",
        givenName: "Steffen",
        familyName: "Giebler",
        alternateName: "52N34S",
        jobTitle: "Product Developer & Indie Founder",
        description:
          "Solo founder and software developer in Berlin Mitte. Builds and ships his own mobile and web applications and turns founders' early ideas into production products.",
        url: "https://steffendoesthings.com",
        image: "https://steffendoesthings.com/me-steffen.png",
        email: "steffen@52n34s.com",
        nationality: { "@type": "Country", name: "Germany" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Berlin",
          addressRegion: "Berlin",
          addressCountry: "DE",
        },
        knowsLanguage: ["en", "de", "es"],
        knowsAbout: [
          "Product development",
          "Software architecture",
          "MVP development",
          "iOS app development",
          "Android app development",
          "React Native",
          "Next.js",
          "TypeScript",
          "Supabase",
          "PostgreSQL",
          "Startup product strategy",
          "Technical due diligence",
        ],
        worksFor: { "@id": "https://steffendoesthings.com/#org" },
        founder: { "@id": "https://steffendoesthings.com/#org" },
        sameAs: [
          "https://www.instagram.com/steffendoesthings/",
          "https://erdibuilds.app/d/steffen",
          "https://52n34s.app",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://steffendoesthings.com/#org",
        name: "52N34S Group",
        url: "https://steffendoesthings.com",
        description:
          "Independent product studio in Berlin Mitte building its own apps and partnering with founders on new products.",
        founder: { "@id": "https://steffendoesthings.com/#steffen" },
        email: "steffen@52n34s.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Berlin",
          addressRegion: "Berlin",
          addressCountry: "DE",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://steffendoesthings.com/#website",
        url: "https://steffendoesthings.com",
        name: "52N34S — Steffen Giebler",
        inLanguage: "en",
        publisher: { "@id": "https://steffendoesthings.com/#org" },
        about: { "@id": "https://steffendoesthings.com/#steffen" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://steffendoesthings.com/#professionalservice",
        name: "52N34S — Product Development",
        provider: { "@id": "https://steffendoesthings.com/#steffen" },
        url: "https://steffendoesthings.com/work",
        areaServed: { "@type": "Place", name: "Worldwide" },
        availableLanguage: ["en", "de", "es"],
        serviceType: [
          "MVP development",
          "Software architecture consulting",
          "Legacy code rescue",
          "Fractional CTO",
          "Feature development",
          "Technology stack consulting",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Berlin",
          addressRegion: "Berlin",
          addressCountry: "DE",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#orivela",
        name: "Orivela",
        description:
          "Notes and records in one place. Capture by voice, text or photo, then ask in plain language to find anything again.",
        applicationCategory: "ProductivityApplication",
        operatingSystem: "iOS",
        url: "https://apps.apple.com/app/orivela-life-admin-vault/id6785050823",
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#kolibi",
        name: "Kolibi",
        description:
          "A bodyweight training coach with nutrition built in. A personal weekly plan, food targets that adjust to every session, meals logged from one photo, and a coach that moves you up a level when you are ready.",
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS",
        url: "https://apps.apple.com/us/app/kolibi-calories-workouts/id6790129149",
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#carpincho",
        name: "Carpincho",
        description:
          "A Spanish learning app for iOS. Short clips with live subtitles, a route of over 180 everyday places, and spoken answers checked right away, in the Spanish of Argentina, Latin America or Spain.",
        applicationCategory: "EducationalApplication",
        operatingSystem: "iOS, Android",
        url: "https://carpincho.app/",
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#erdi",
        name: "Erdi",
        description:
          "An assistant for founders who run several businesses. A three-minute morning brief on what moved and why, an inbox that sorts itself with replies ready in your tone, and instant alerts with the likely cause and a fix to approve. Suggestions, copilot or autopilot per area, every action reversible, data in the EU.",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS",
        url: "https://erdiknows.com",
        offers: {
          "@type": "Offer",
          price: "39",
          priceCurrency: "EUR",
          description: "14-day free trial, then from €39 per month.",
        },
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#erdibuilds",
        name: "ErdiBuilds",
        description:
          "A marketplace for apps, SaaS, websites and games. Founders get matched with verified developers who have already built something similar and pay one milestone at a time, released only after they approve the work.",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS",
        url: "https://erdibuilds.app",
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://steffendoesthings.com/#spicecut",
        name: "SpiceCut",
        description:
          "Upload your phone videos and get a finished 9:16 reel with music, text and stickers, ready to share on Instagram and TikTok. Made for restaurants, salons, shops and creators.",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web, iOS",
        url: "https://spicecut.app",
        author: { "@id": "https://steffendoesthings.com/#steffen" },
        publisher: { "@id": "https://steffendoesthings.com/#org" },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
