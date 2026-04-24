import { Clock, Sparkles } from "lucide-react";
import { routeSpots } from "@/lib/route-data";

export default function SpotCards() {
  return (
    <section className="py-20 sm:py-24" id="spots">
      <div className="section-shell">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/68 px-3 py-1 text-sm font-medium text-tea-800 shadow-sm">
            <Sparkles size={15} aria-hidden="true" />
            沿途看点
          </p>
          <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            六个停留点，把溪流、茶村和山脊都走进来
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {routeSpots.map((spot, index) => {
            const Icon = spot.icon;
            return (
              <article
                className="fade-section group rounded-[1.5rem] border border-white/76 bg-white/72 p-5 shadow-card backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white sm:p-6"
                key={spot.name}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className={`grid size-12 place-items-center rounded-2xl ${spot.tone}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-tea-50 px-3 py-1 text-sm font-semibold text-tea-700">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink">{spot.name}</h3>
                <p className="mt-1 text-sm font-medium text-tea-700">{spot.subtitle}</p>
                <p className="mt-4 min-h-[84px] text-base leading-7 text-ink/68">{spot.description}</p>
                <div className="mt-5 space-y-3 border-t border-tea-700/10 pt-4">
                  <div>
                    <p className="text-xs font-semibold text-ink/46">推荐看点</p>
                    <p className="mt-1 text-sm leading-6 text-ink/78">{spot.highlight}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-tea-800">
                    <Clock size={16} aria-hidden="true" />
                    预计游览 / 徒步：{spot.duration}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
