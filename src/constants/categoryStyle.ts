import {
  Code2,
  Server,
  Database,
  Shield,
  Palette,
  LineChart,
  Settings,
  Rows,
  Braces,
} from "lucide-react";

// Define the shape for each category entry
type CategoryStyle = {
  icon: React.ElementType; // ✅ no JSX namespace issue
  bg: string;
  fg: string;
  ring: string;
};

export const CATEGORY_STYLE: Record<string, CategoryStyle> = {
  Frontend: {
    icon: Code2,
    bg: "from-indigo-500/15 to-indigo-500/5",
    fg: "text-indigo-500",
    ring: "ring-indigo-400/40",
  },
  Backend: {
    icon: Server,
    bg: "from-blue-500/15 to-blue-500/5",
    fg: "text-blue-500",
    ring: "ring-blue-400/40",
  },
  Databases: {
    icon: Database,
    bg: "from-emerald-500/15 to-emerald-500/5",
    fg: "text-emerald-500",
    ring: "ring-emerald-400/40",
  },
  Security: {
    icon: Shield,
    bg: "from-rose-500/15 to-rose-500/5",
    fg: "text-rose-500",
    ring: "ring-rose-400/40",
  },
  Design: {
    icon: Palette,
    bg: "from-pink-500/15 to-pink-500/5",
    fg: "text-pink-500",
    ring: "ring-pink-400/40",
  },
  DevOps: {
    icon: Settings,
    bg: "from-amber-500/15 to-amber-500/5",
    fg: "text-amber-500",
    ring: "ring-amber-400/40",
  },
  "Data Science": {
    icon: LineChart,
    bg: "from-violet-500/15 to-violet-500/5",
    fg: "text-violet-500",
    ring: "ring-violet-400/40",
  },
  Algorithms: {
    icon: Braces,
    bg: "from-sky-500/15 to-sky-500/5",
    fg: "text-sky-500",
    ring: "ring-sky-400/40",
  },
  CSS: {
    icon: Rows,
    bg: "from-cyan-500/15 to-cyan-500/5",
    fg: "text-cyan-500",
    ring: "ring-cyan-400/40",
  },
};

// Default/fallback style if category not found
export const CATEGORY_FALLBACK: CategoryStyle = {
  icon: Code2,
  bg: "from-slate-500/15 to-slate-500/5",
  fg: "text-slate-500",
  ring: "ring-slate-400/40",
};
