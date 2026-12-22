import { PageHead, Enquiry } from "./sections";
import { Book, Phone } from "./ui";
type Props = { title: string; answer: string; trail: [string, string][]; children: React.ReactNode; enquiry?: boolean; topic?: string; wide?: boolean; cta?: boolean };
export const SimplePage = ({ title, answer, trail, children, enquiry = true, topic, wide, cta = true }: Props) => (
  <><PageHead title={title} answer={answer} trail={trail}>{cta && enquiry ? <><Book /><Phone className="btn btn-line" /></> : undefined}</PageHead>
    <div className={`wrap pb-24 ${wide ? "" : "grid12"}`}>{wide ? children : <div className="prose lg:col-span-8 lg:col-start-3">{children}</div>}</div>{enquiry && <Enquiry topic={topic} />}</>
);
