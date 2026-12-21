import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export interface FaqEntry {
  id: string;
  pertanyaan: string;
  jawaban: string[];
}

export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  return (
    <Accordion type="single" collapsible className="faq-acc w-full">
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.pertanyaan}</AccordionTrigger>
          <AccordionContent>
            {item.jawaban.map((p, i) => (
              <p key={i} className={i ? "mt-3" : ""}>
                {p}
              </p>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
