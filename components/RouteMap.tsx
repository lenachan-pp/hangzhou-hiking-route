import { Map, Navigation } from "lucide-react";
import { routeNodes } from "@/lib/route-data";

const mapPoints = [
  { x: 8, y: 74 },
  { x: 23, y: 58 },
  { x: 42, y: 63 },
  { x: 57, y: 39 },
  { x: 73, y: 30 },
  { x: 91, y: 19 }
];

export default function RouteMap() {
  return (
    <section className="relative py-20 sm:py-24" id="route-detail">
      <div className="section-shell">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-tea-100 px-3 py-1 text-sm font-medium text-tea-800">
              <Map size={15} aria-hidden="true" />
              路线概览
            </p>
            <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
              从溪谷走向茶山，再沿山脊落入梅家坞
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-ink/68">
            这条线的节奏很舒服：前半段亲水清凉，中段进茶村补给，后半段进入十里琅珰的山脊视野。
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="leaf-pattern relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/64 p-4 shadow-card backdrop-blur sm:p-8">
            <svg
              aria-label="九溪到梅家坞路线示意"
              className="h-[330px] w-full sm:h-[420px]"
              role="img"
              viewBox="0 0 100 86"
            >
              <defs>
                <linearGradient id="routeLine" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#8fb8a5" />
                  <stop offset="55%" stopColor="#5f8b43" />
                  <stop offset="100%" stopColor="#c3a66d" />
                </linearGradient>
              </defs>
              <path
                d="M4 76 C14 60, 24 64, 30 53 S47 66, 53 45 S67 28, 76 30 S84 25, 95 16"
                fill="none"
                stroke="url(#routeLine)"
                strokeDasharray="8 6"
                strokeLinecap="round"
                strokeWidth="2.3"
                className="animate-draw"
                pathLength="620"
              />
              <path
                d="M3 82 C18 74, 32 76, 43 68 C56 58, 67 63, 82 54 C91 49, 97 43, 101 38 L101 86 L3 86 Z"
                fill="#e8edd5"
                opacity="0.72"
              />
              <path
                d="M0 67 C16 58, 27 61, 39 49 C49 38, 62 37, 74 26 C84 17, 92 15, 100 8 L100 86 L0 86 Z"
                fill="#d2e1c0"
                opacity="0.62"
              />
              <path
                d="M0 72 C18 65, 26 69, 42 56 C52 48, 66 45, 80 34 C90 26, 96 24, 100 21"
                fill="none"
                stroke="#6f9560"
                strokeLinecap="round"
                strokeWidth="0.9"
                opacity="0.35"
              />
              {mapPoints.map((point, index) => (
                <g key={routeNodes[index]}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    fill="#fbf7ea"
                    r="4.5"
                    stroke="#466d32"
                    strokeWidth="1.5"
                  />
                  <circle cx={point.x} cy={point.y} fill="#5f8b43" r="1.7" />
                  <text
                    fill="#1e3328"
                    fontSize="3.3"
                    fontWeight="700"
                    textAnchor={index < 3 ? "start" : "end"}
                    x={point.x + (index < 3 ? 5.2 : -5.2)}
                    y={point.y - 4.5}
                  >
                    {routeNodes[index]}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="rounded-[1.75rem] border border-tea-700/10 bg-ink p-6 text-rice shadow-soft sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-rice/12">
                <Navigation size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-rice/60">Route Flow</p>
                <h3 className="font-serif text-2xl">一路茶香的六段节奏</h3>
              </div>
            </div>
            <div className="space-y-3">
              {routeNodes.map((node, index) => (
                <div
                  className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.06] p-3 transition hover:bg-white/[0.1]"
                  key={node}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-rice text-sm font-bold text-tea-800">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{node}</p>
                    <p className="text-sm text-rice/58">
                      {index === routeNodes.length - 1 ? "终点茶歇与返程" : "继续前往下一站"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
