import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import teamlunch from "@/images/apps/icon-teamlunch.jpg";
import moviego from "@/images/apps/icon-moviego.jpg";
import calway from "@/images/apps/icon-calway.jpg";
import twogivers from "@/images/apps/icon-2givers.jpg";
import plantus from "@/images/apps/icon-plantus.jpg";
import lorenzon from "@/images/sites/icon-lorenzon.png";
import antiqpro from "@/images/apps/icon-antiqpro.jpg";
import speakem from "@/images/apps/icon-speakem.jpg";
import cointerest from "@/images/apps/icon-cointerest.jpg";
import mazali from "@/images/apps/icon-mazali.jpg";
import avtotest from "@/images/apps/icon-avtotest.jpg";
import gardenz from "@/images/apps/icon-gardenz.jpg";
import mindshelf from "@/images/apps/icon-mindshelf.jpg";

// Ordered so that neighbours differ in colour; the line closes into a loop.
const apps: { name: string; icon: StaticImageData }[] = [
  { name: "TeamLunch", icon: teamlunch },
  { name: "MovieGo", icon: moviego },
  { name: "CalWay", icon: calway },
  { name: "2givers", icon: twogivers },
  { name: "Plantus", icon: plantus },
  { name: "Lorenzon", icon: lorenzon },
  { name: "AntiqPro", icon: antiqpro },
  { name: "Speakem", icon: speakem },
  { name: "Cointerest", icon: cointerest },
  { name: "Mazali", icon: mazali },
  { name: "Avto Test", icon: avtotest },
  { name: "Gardenz", icon: gardenz },
  { name: "MindShelf", icon: mindshelf },
];

/**
 * The edge of a dark planet under the hero, lit violet from behind, with the
 * apps sailing along its rim without end. Each app hangs on an arm from the
 * planet's centre; the arms turn from one side to the other with evenly
 * spaced delays, so there is always a line of apps on the rim. CSS only.
 */
export function AppRim({ label }: { label: string }) {
  return (
    <div
      className="rim"
      role="img"
      aria-label={`${label}: ${apps.map((a) => a.name).join(", ")}`}
      style={{ "--n": apps.length } as CSSProperties}
    >
      <div className="rim__glow" aria-hidden="true" />
      <div className="rim__planet" aria-hidden="true" />
      <div className="rim__shine" aria-hidden="true" />
      <div className="rim__track" aria-hidden="true">
        {apps.map((a, i) => (
          <div key={a.name} className="rim__arm" style={{ "--i": i } as CSSProperties}>
            <div className="rim__app" title={a.name}>
              <Image src={a.icon} alt="" sizes="80px" loading="eager" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
