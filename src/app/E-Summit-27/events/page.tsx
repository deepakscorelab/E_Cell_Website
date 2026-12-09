import type { Metadata } from "next";
import { Download } from "lucide-react";
import Reveal from "@/components/E-Summit-27/Reveal";
import SplitHeading from "@/components/E-Summit-27/SplitHeading";
import EventCard27 from "@/components/E-Summit-27/sections/EventCard27";
import { highlightedEvents } from "@/context/E-Summit-27/homeData";
import { asset, EVENT_DATES, VENUE } from "@/context/E-Summit-27/constants";

export const metadata: Metadata = { title: "Events | E-Summit'27 | IIT Ropar", description: "Explore all 15 highlighted events at E-Summit'27. Free participation for everyone." };

export default function EventsPage() {
  return (
    <main id="top" className="px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="e27-label mb-4">{EVENT_DATES} · {VENUE}</p>
          <SplitHeading className="e27-heading text-5xl sm:text-7xl">Explore <span className="text-white">events</span></SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-[var(--e27-muted)]">15 highlighted events, from startup challenges to live entertainment. All events are free for everyone. Individual event schedules will be announced.</p>
          <a href={asset("edition27/brochure.pdf")} target="_blank" rel="noopener noreferrer" className="e27-btn e27-btn-ghost mt-6"><Download size={16} aria-hidden="true" /> E-Summit Brochure</a>
        </Reveal>
        <ul className="e27-event-grid">
          {highlightedEvents.map((ev, i) => <li key={ev.id}><Reveal delay={(i % 3) * 0.07} className="h-full"><EventCard27 event={ev} showImage /></Reveal></li>)}
        </ul>
      </div>
    </main>
  );
}
