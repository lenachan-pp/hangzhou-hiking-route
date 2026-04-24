import { Bus, Clock4, Info } from "lucide-react";
import { transportTips } from "@/lib/route-data";

const icons = [Bus, Bus, Clock4];

export default function TransportTips() {
  return (
    <section className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="rounded-[1.75rem] border border-tea-700/10 bg-white/68 p-6 shadow-soft backdrop-blur sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-tea-100 px-3 py-1 text-sm font-medium text-tea-800">
                <Info size={15} aria-hidden="true" />
                交通建议
              </p>
              <h2 className="font-serif text-3xl text-ink sm:text-4xl">起终点都适合公交衔接</h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-ink/66">
              这条线不是环线，安排公共交通会更省心；旺季和节假日建议预留返程排队时间。
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {transportTips.map((tip, index) => {
              const Icon = icons[index];
              return (
                <article
                  className="rounded-[1.25rem] border border-tea-700/10 bg-rice/80 p-5 transition hover:-translate-y-1 hover:bg-rice"
                  key={tip.title}
                >
                  <div className="mb-5 grid size-11 place-items-center rounded-full bg-white text-tea-700 shadow-sm">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{tip.title}</h3>
                  <p className="mt-3 text-base leading-7 text-ink/68">{tip.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
