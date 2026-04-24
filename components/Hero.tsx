import { ArrowDown, MapPinned } from "lucide-react";
import type { CSSProperties } from "react";
import { heroBadges, routeMapFallbackImage, routeMapImage, routeStats } from "@/lib/route-data";

export default function Hero() {
  return (
    <section className="watercolor-paper relative min-h-screen overflow-hidden px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      <div className="absolute left-0 top-12 h-40 w-40 rounded-full bg-emerald-200/20 blur-3xl" />
      <div className="absolute bottom-16 right-0 h-56 w-56 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="section-shell relative z-10 flex min-h-[calc(100vh-72px)] flex-col justify-center">
        <nav className="mb-8 flex items-center justify-between gap-4 py-3 text-sm text-ink/70">
          <a className="flex items-center gap-2 font-medium text-ink" href="#">
            <span className="grid size-9 place-items-center rounded-full bg-tea-700 text-rice shadow-card">
              <MapPinned size={18} aria-hidden="true" />
            </span>
            Hangzhou Weekend Trail
          </a>
          <a
            className="hidden rounded-full border border-tea-700/20 bg-white/40 px-4 py-2 backdrop-blur transition hover:border-tea-600 hover:bg-white/70 sm:inline-flex"
            href="#travel-info"
          >
            实用信息
          </a>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="fade-section max-w-2xl">
            <div className="mb-5 flex flex-wrap gap-2">
              {heroBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-tea-700/10 bg-white/55 px-3 py-2 text-sm text-tea-800 shadow-sm backdrop-blur"
                    key={badge.label}
                  >
                    <Icon size={15} aria-hidden="true" />
                    {badge.label}
                  </span>
                );
              })}
            </div>
            <p className="mb-4 font-serif text-lg text-tea-700">杭州经典徒步线</p>
            <h1 className="max-w-[780px] font-serif text-[clamp(2.55rem,8vw,5.8rem)] leading-[1.05] text-ink">
              九溪 · 龙井 · 十里琅珰 · 梅家坞
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/72 sm:text-xl">
              山水茶乡，一路茶香的杭州经典徒步线
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full bg-tea-700 px-6 py-3 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-tea-800 focus:outline-none focus:ring-4 focus:ring-tea-300"
                href="#route-detail"
              >
                查看路线详情
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-tea-700/20 bg-white/60 px-6 py-3 text-base font-semibold text-tea-800 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
                href="#spots"
              >
                浏览景点卡片
              </a>
            </div>
          </div>

          <div className="fade-section relative lg:pl-2" style={{ animationDelay: "120ms" }}>
            <div className="absolute -left-4 top-9 hidden h-32 w-24 rounded-[50%] border border-tea-500/20 lg:block" />
            <div
              className="map-visual group relative aspect-[4/5] max-h-[680px] min-h-[420px] overflow-hidden rounded-[2rem] border border-white/70 bg-rice shadow-soft transition duration-500 hover:-translate-y-1 sm:aspect-[5/4] lg:aspect-[4/5]"
              style={
                {
                  "--route-map-images": `url("${routeMapImage}"), url("${routeMapFallbackImage}")`
                } as CSSProperties
              }
            >
              <div className="absolute inset-x-5 bottom-5 rounded-3xl border border-white/70 bg-white/72 p-4 shadow-card backdrop-blur-md sm:inset-x-7 sm:bottom-7 sm:p-5">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {routeStats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-xs text-ink/56">{stat.label}</p>
                      <p className="mt-1 text-lg font-semibold text-ink">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute left-6 top-6 rounded-full bg-white/78 px-4 py-2 text-sm font-medium text-tea-800 shadow-card backdrop-blur">
                九溪到梅家坞
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
