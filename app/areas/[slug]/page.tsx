import { notFound } from "next/navigation";
import { clinic, meta, areas } from "@/lib/site";
import { SimplePage } from "@/components/simple-page";
import { Sample, TLinks } from "@/components/ui";
export const dynamicParams = false;
export const generateStaticParams = () => areas.map((a) => ({ slug: a.slug }));
type P = { params: Promise<{ slug: string }> };
const get = async (p: P["params"]) => { const { slug } = await p; return areas.find((a) => a.slug === slug); };
export async function generateMetadata({ params }: P) { const a = await get(params); return a ? meta(`Dentist near ${a.name}`, `Travelling from ${a.name} to ${clinic.name} in ${clinic.city}? Directions, parking, public transport and how to book.`, `/areas/${a.slug}`) : {}; }
export default async function Page({ params }: P) { const a = await get(params); if (!a) notFound(); return <SimplePage title={`Dentist for ${a.name}`} trail={[["The practice", "/about"], [a.name, `/areas/${a.slug}`]]} answer={`${a.intro} ${clinic.name} is at ${clinic.address.line1}, ${clinic.city} ${clinic.address.postcode}.`}><p><Sample show={a.sample} /></p><h2>Directions</h2><p>{a.directions}</p><h2>Parking</h2><p>{a.parking}</p><h2>Public transport</h2><p>{a.transport}</p><h2>Popular reasons to visit</h2><TLinks slugs={["check-ups", "hygiene", "emergency-dentist"]} /></SimplePage>; }
