import { Briefcase, GraduationCap, Palette, Sparkles, UserRound, FolderOpen } from "lucide-react";
import { cn } from "@/lib/cn";

export const TABS = [
  { id: "basic", label: "Basic Info", icon: UserRound },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "theme", label: "Theme", icon: Palette },
] as const;

export type TabId = (typeof TABS)[number]["id"];

export function TabBar({ active, onChange }: { active: TabId; onChange: (t: TabId) => void }) {
  return (
    <nav className="tab-scroll sticky top-0 z-20 flex gap-1 overflow-x-auto border-b border-line bg-paper/95 px-3 py-2 backdrop-blur">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition",
            active === tab.id
              ? "bg-ink text-white shadow-sm"
              : "text-ink-soft hover:bg-white hover:text-ink",
          )}
        >
          <tab.icon size={15} />
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
