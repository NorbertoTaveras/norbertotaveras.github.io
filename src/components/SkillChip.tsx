export function SkillChip({ children }: { children: string }) {
  return (
    <span className="cursor-default rounded-md border border-white/[0.1] bg-white/[0.05] px-2 py-1 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  );
}
