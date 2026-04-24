import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-tea-700/10 bg-rice/70 py-10">
      <div className="section-shell flex flex-col justify-between gap-4 text-sm text-ink/62 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 font-medium text-ink">
          <span className="grid size-8 place-items-center rounded-full bg-tea-700 text-white">
            <Leaf size={16} aria-hidden="true" />
          </span>
          九溪 · 龙井 · 十里琅珰 · 梅家坞
        </div>
        <p>周末徒步攻略分享 · 山水茶乡一路茶香</p>
      </div>
    </footer>
  );
}
