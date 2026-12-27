import { MapPin } from "lucide-react";
import { CENTRE, CENTRE_ADDRESS } from "@/lib/tuitions-location";

/**
 * AreasServed — plain-sentence local relevance on /tuitions.
 *
 * One centre, on Kammanahalli Main Road. The neighbourhoods below are areas
 * families come from, never branches, and no distances or travel times are
 * claimed (none are in the verified facts). Everything here reads from CENTRE
 * so it can't drift from the Google Business Profile address.
 */
const AREA_LINES: { area: string; line: string }[] = [
  {
    area: "Kammanahalli",
    line: "Our centre is here, on Kammanahalli Main Road in St Thomas Town. Batches for Grades 1 to 10 run Monday to Friday, 4 to 8 PM.",
  },
  {
    area: "Kalyan Nagar",
    line: "Families from Kalyan Nagar join our CBSE, ICSE and Karnataka State Board batches. Book a free demo class and see a batch of up to 8 before you decide.",
  },
  {
    area: "HRBR Layout",
    line: "Families from HRBR Layout join the same small batches, with weekly WhatsApp updates on what was taught and the homework set.",
  },
  {
    area: "Hennur and Horamavu",
    line: "We also teach children from Hennur and Horamavu. WhatsApp us and we will confirm current slots for your child's grade.",
  },
];

export function AreasServed() {
  return (
    <section aria-labelledby="areas-heading" className="bg-cream py-20 dark:bg-chalk-dark sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="areas-heading"
          className="font-playfair text-3xl font-bold text-board dark:text-chalk sm:text-4xl"
        >
          Tuitions for Kammanahalli, Kalyan Nagar and HRBR Layout
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-chalk/60">
          One centre, at {CENTRE_ADDRESS}. Children come to us from the neighbourhoods around it.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {AREA_LINES.map((a) => (
            <li
              key={a.area}
              className="rounded-2xl border border-board/10 bg-white p-6 dark:border-chalk/10 dark:bg-board"
            >
              <h3 className="flex items-center gap-2 font-playfair text-xl font-bold text-board dark:text-chalk">
                <MapPin size={18} className="text-chalk-orange" aria-hidden />
                {a.area}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-gray-600 dark:text-chalk/60">{a.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-gray-500 dark:text-chalk/50">
          <a
            href={CENTRE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-chalk-orange underline-offset-4 hover:underline"
          >
            Open the centre on Google Maps
          </a>
        </p>
      </div>
    </section>
  );
}
