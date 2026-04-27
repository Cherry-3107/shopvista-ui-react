export const PRODUCTS = [
  {
    id: 1,
    name: "PermitFlow Pro",
    category: "Permits",
    price: 49,
    oldPrice: 79,
    description:
      "End-to-end permit lifecycle management for building, zoning & environmental departments.",
    image: "https://placehold.co/400x220/dbeafe/1a6eff?text=PermitFlow",
    badge: "Popular",
  },
  {
    id: 2,
    name: "CivicPay Gateway",
    category: "Finance",
    price: 39,
    oldPrice: 59,
    description:
      "Secure online payment processing for taxes, fines, utility bills, and municipal fees.",
    image: "https://placehold.co/400x220/dcfce7/16a34a?text=CivicPay",
    badge: null,
  },
  {
    id: 3,
    name: "RecordVault",
    category: "Records",
    price: 59,
    oldPrice: 89,
    description:
      "FOIA-compliant digital records management with powerful search and automated retention.",
    image: "https://placehold.co/400x220/fef9c3/ca8a04?text=RecordVault",
    badge: "New",
  },
  {
    id: 4,
    name: "CityPulse Dashboard",
    category: "Analytics",
    price: 69,
    oldPrice: 99,
    description:
      "Live city-wide KPI monitoring with customisable widgets, alerts & public transparency portals.",
    image: "https://placehold.co/400x220/ffe4e6/e11d48?text=CityPulse",
    badge: null,
  },
  {
    id: 5,
    name: "InspectPro",
    category: "Permits",
    price: 44,
    oldPrice: 64,
    description:
      "Mobile-first field inspection tool with offline support, checklists, and auto-generated reports.",
    image: "https://placehold.co/400x220/ede9fe/7c3aed?text=InspectPro",
    badge: null,
  },
  {
    id: 6,
    name: "BudgetLens",
    category: "Finance",
    price: 55,
    oldPrice: 85,
    description:
      "Transparent budget planning and public reporting tool built for municipal finance teams.",
    image: "https://placehold.co/400x220/d1fae5/059669?text=BudgetLens",
    badge: "Sale",
  },
  {
    id: 7,
    name: "RequestTrack",
    category: "Records",
    price: 35,
    oldPrice: 55,
    description:
      "Streamlined public records request portal with status tracking and automated responses.",
    image: "https://placehold.co/400x220/fff7ed/ea580c?text=RequestTrack",
    badge: null,
  },
  {
    id: 8,
    name: "OpenData Hub",
    category: "Analytics",
    price: 79,
    oldPrice: 119,
    description:
      "Publish, visualise, and share government datasets with the public through a self-service portal.",
    image: "https://placehold.co/400x220/fce7f3/db2777?text=OpenData",
    badge: "New",
  },
];

export const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
