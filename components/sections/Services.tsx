import { H2, LineIcon, RoundIcon, Section, Two, type LineIconName } from "@/components/ui";
import type { Dict } from "@/lib/dictionaries";

// One icon per service, in the dictionary's order.
const icons: LineIconName[] = ["globe", "phone", "server", "tv", "rocket", "spark", "video"];

export function Services({ t }: { t: Dict["services"] }) {
  return (
    <Section id="services">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="grid grid--260">
        {t.items.map((s, i) => (
          <article key={icons[i]} className="card service">
            <RoundIcon>
              <LineIcon name={icons[i]} />
            </RoundIcon>
            <Two size={17} lead={s.lead} rest={s.rest} />
          </article>
        ))}
        <article className="card service service--price">
          <Two size={17} lead={t.priceLead} rest={t.priceRest} />
          <div className="push-down">
            <a href="#contact" className="pill pill--white">
              {t.start}
            </a>
          </div>
        </article>
      </div>
    </Section>
  );
}
