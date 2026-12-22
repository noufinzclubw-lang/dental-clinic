export type Treatment = {
  slug: string; group: GroupId; name: string; h1?: string; title: string; desc: string;
  answer: string; fee?: string; feeNote: string; visits: string; time: string; anaesthetic: string; nhs: string;
  suits: string[]; notSuits: string; steps: [string, string][]; benefits: string[]; risks: string[];
  alt: { text: string; head?: string[]; rows?: string[][] }; after: string; more?: string; faqs: [string, string][];
  related: string[]; source: [string, string]; by: string;
};
export type GroupId = "general" | "cosmetic" | "straightening" | "implants" | "restore" | "urgent";
