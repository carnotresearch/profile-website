import type { Metadata } from "next"
import { SaathiContent } from "./content"

export const metadata: Metadata = {
  title: "SAATHI | Delhi Public Transport AI Assistant | Carnot Research",
  description:
    "SAATHI helps Delhi commuters plan multimodal journeys, check fares and scheduled service information, and access emergency helpline information through text or voice in supported languages.",
  keywords: [
    "SAATHI AI",
    "Delhi public transport assistant",
    "multilingual AI chatbot",
    "Delhi metro AI",
    "bus route planner AI",
    "Carnot Research SAATHI",
    "JICA BCG FITT award",
    "voice AI Hindi",
  ],
  openGraph: {
    title: "SAATHI – Delhi Public Transport AI Assistant",
    description:
      "SAATHI helps Delhi commuters plan multimodal journeys, check fares and scheduled service information, and access emergency helpline information through text or voice in supported languages.",
    url: "https://carnotresearch.com/products/saathi",
  },
  alternates: { canonical: "https://carnotresearch.com/products/saathi" },
}

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SAATHI",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "PublicTransportAssistant",
  operatingSystem: "Web, Android, iOS",
  description:
    "SAATHI helps Delhi commuters plan multimodal journeys, check fares and scheduled service information, and access emergency helpline information through text or voice in supported languages.",
  url: "https://carnotresearch.com/products/saathi",
  award: "JICA–BCG–FITT IIT Delhi Transport Stack Open Innovation Challenge Winner 2025",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://carnotresearch.com/products/saathi",
  },
  featureList: [
    "Journey planning via metro, bus & multimodal routes",
    "Metro station info: accessibility, facilities and timings",
    "Bus and metro fares, cards, and schedule queries",
    "Voice messages: ask by speaking, receive audio responses",
    "Interaction in supported languages",
    "Emergency helpline access and lost-and-found assistance",
  ],
  provider: {
    "@type": "Organization",
    name: "Carnot Research",
    url: "https://carnotresearch.com",
    "@id": "https://carnotresearch.com/#organization",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://bot.carnotresearch.com/",
  },
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carnotresearch.com" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://carnotresearch.com/products" },
    { "@type": "ListItem", position: 3, name: "SAATHI", item: "https://carnotresearch.com/products/saathi" },
  ],
}

export default function SaathiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SaathiContent />
    </>
  )
}
