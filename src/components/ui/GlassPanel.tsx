import { cn } from "@/lib/utils";

type GlassPanelProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
};

export function GlassPanel({
  children,
  className,
  as: Tag = "div",
  ...props
}: GlassPanelProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-white/12 bg-[rgba(8,16,32,0.72)] shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
