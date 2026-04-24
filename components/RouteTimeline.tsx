import { routeNodes } from "@/lib/route-data";

export default function RouteTimeline() {
  return (
    <section className="bg-white/38 py-16 sm:py-20">
      <div className="section-shell">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-tea-700">Route Timeline</p>
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">路线节点</h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-ink/60 md:block">
            建议上午出发，把溪谷和山脊都留给光线最柔和的时段。
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-5 h-[calc(100%-40px)] w-px bg-tea-700/18 md:left-0 md:right-0 md:top-[34px] md:mx-auto md:h-px md:w-full" />
          <div className="grid gap-4 md:grid-cols-6">
            {routeNodes.map((node, index) => (
              <article
                className="fade-section relative flex gap-4 rounded-3xl border border-tea-700/10 bg-rice/84 p-4 shadow-card transition hover:-translate-y-1 hover:bg-white md:block md:min-h-[178px]"
                key={node}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-tea-700/20 bg-tea-700 text-sm font-bold text-white shadow-sm md:mb-5">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink">{node}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/62">
                    {index === 0
                      ? "公交抵达，整理装备"
                      : index === routeNodes.length - 1
                        ? "用餐喝茶，返程收尾"
                        : "沿路线继续向前"}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
