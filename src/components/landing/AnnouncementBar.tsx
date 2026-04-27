import { Zap } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="w-full bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-3 text-sm font-medium">
        <Zap className="h-4 w-4 fill-current" />
        <a href="#" className="underline underline-offset-2 hover:opacity-90">
          Try Zaracle Agents today
        </a>
        <span className="opacity-95">. Multiply your team's productivity 10X.</span>
      </div>
    </div>
  );
}
