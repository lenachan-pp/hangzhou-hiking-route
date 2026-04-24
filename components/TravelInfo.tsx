import { Backpack, CalendarDays, Gauge, Route, ShieldCheck, Timer } from "lucide-react";
import { practicalInfo } from "@/lib/route-data";

const infoIcons = [Timer, Route, Gauge, ShieldCheck, Backpack, CalendarDays];

export default function TravelInfo() {
  return (
    <section className="relative bg-tea-900 py-20 text-rice sm:py-24" id="travel-info">
      <div className="absolute inset-0 opacity-[0.18]">
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 520">
          <path
            d="M0 368 C180 292, 311 332, 455 244 C638 132, 799 178, 962 112 C1146 38, 1268 76, 1440 12 L1440 520 L0 520 Z"
            fill="#8fb8a5"
          />
          <path
            d="M0 418 C214 350, 352 378, 516 292 C718 187, 863 254, 1041 182 C1211 113, 1331 121, 1440 74 L1440 520 L0 520 Z"
            fill="#e6d6b8"
            opacity="0.54"
          />
        </svg>
      </div>
      <div className="section-shell relative z-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-[0.78fr_1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold text-rice/66">Practical Guide</p>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">出发前看这一组信息就够了</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-rice/70">
            全线更适合有一点步行基础的人。若遇到雨天，九溪段会更有水汽，但石板路和山脊路段需要放慢脚步。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {practicalInfo.map((item, index) => {
            const Icon = infoIcons[index];
            return (
              <article
                className="rounded-[1.35rem] border border-white/10 bg-white/[0.08] p-5 backdrop-blur transition hover:bg-white/[0.12]"
                key={item.label}
              >
                <div className="mb-4 grid size-11 place-items-center rounded-full bg-rice text-tea-800">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <p className="text-sm text-rice/58">{item.label}</p>
                <p className="mt-2 text-lg font-semibold leading-7 text-white">{item.value}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
