import {
  BusFront,
  Camera,
  CloudSun,
  Footprints,
  Leaf,
  Mountain,
  Waves
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type RouteSpot = {
  name: string;
  subtitle: string;
  description: string;
  highlight: string;
  duration: string;
  tone: string;
  icon: LucideIcon;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const routeMapFile = process.env.NEXT_PUBLIC_ROUTE_MAP_FILE ?? "jiuxi-route-map.jpg";

export const routeMapImage = `${basePath}/images/${routeMapFile}`;
export const routeMapFallbackImage = `${basePath}/images/route-map-placeholder.svg`;

export const routeNodes = [
  "九溪公交站",
  "九溪烟树",
  "九溪十八涧",
  "龙井村",
  "十里琅珰",
  "梅家坞"
];

export const routeSpots: RouteSpot[] = [
  {
    name: "九溪公交站",
    subtitle: "轻松抵达的山水起点",
    description: "从市区公交抵达后即可开始徒步，路口视野开阔，适合整理装备、补水和确认路线。",
    highlight: "公交便捷、起步平缓、适合热身",
    duration: "10-15 分钟",
    tone: "bg-emerald-50 text-emerald-700",
    icon: BusFront
  },
  {
    name: "九溪烟树",
    subtitle: "溪水古树间的江南烟岚",
    description: "西湖十景之一，溪流、古树与雾气交织，晴雨都很有层次，是路线里最有江南意境的开篇。",
    highlight: "溪桥、古木、烟岚水色",
    duration: "30-45 分钟",
    tone: "bg-teal-50 text-teal-700",
    icon: CloudSun
  },
  {
    name: "九溪十八涧",
    subtitle: "沿溪而行的经典徒步段",
    description: "石板路贴着溪流延伸，树荫浓密，水声一路相伴，是整条路线最清凉、最适合慢走的一段。",
    highlight: "石板路、浅溪、林荫、涉水点",
    duration: "60-90 分钟",
    tone: "bg-cyan-50 text-cyan-700",
    icon: Waves
  },
  {
    name: "龙井村",
    subtitle: "茶香里的村落休息点",
    description: "茶山环抱的村落，适合短暂停留，找一处茶座歇脚，也可以顺路看看茶园和老屋。",
    highlight: "茶园、村巷、龙井茶、补给休息",
    duration: "45-60 分钟",
    tone: "bg-lime-50 text-lime-700",
    icon: Leaf
  },
  {
    name: "十里琅珰",
    subtitle: "看见西湖群山的山脊步道",
    description: "从茶村上到山脊，步道起伏更明显，登高后可俯瞰茶田肌理与西湖群山，是路线的高光段。",
    highlight: "山脊步道、茶山俯瞰、群山层次",
    duration: "90-120 分钟",
    tone: "bg-amber-50 text-amber-700",
    icon: Mountain
  },
  {
    name: "梅家坞",
    subtitle: "在茶园风光里收束行程",
    description: "终点茶园风光浓郁，适合用餐、喝茶和等公交返程，让周末徒步以一杯热茶收尾。",
    highlight: "茶园餐厅、茶馆、返程公交",
    duration: "60-90 分钟",
    tone: "bg-stone-100 text-stone-700",
    icon: Camera
  }
];

export const practicalInfo = [
  { label: "推荐用时", value: "约 4.5-6 小时" },
  { label: "距离", value: "约 13.5 公里" },
  { label: "难度", value: "中等" },
  { label: "适合人群", value: "喜欢自然风光、茶园、轻徒步的人" },
  { label: "建议装备", value: "舒适徒步鞋、防晒、饮用水、轻便雨具" },
  { label: "最佳季节", value: "春秋最佳，春季新茶、秋季山色更好" }
];

export const transportTips = [
  {
    title: "起点",
    body: "可乘公交到“九溪公交站”，下车后沿九溪路进入景区。"
  },
  {
    title: "终点",
    body: "梅家坞有公交可返回市区，也适合预留时间用餐、喝茶。"
  },
  {
    title: "提醒",
    body: "节假日人多，建议早出发；雨后溪流和石板路更美，也更需要防滑。"
  }
];

export const routeStats = [
  { label: "全程", value: "13.5 km" },
  { label: "爬升感", value: "中等" },
  { label: "风景密度", value: "高" },
  { label: "茶歇", value: "2 处+" }
];

export const heroBadges = [
  { icon: Footprints, label: "周末轻徒步" },
  { icon: Leaf, label: "茶山村落" },
  { icon: Waves, label: "溪流林荫" }
];
