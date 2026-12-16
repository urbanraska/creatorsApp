export function CountBadge({ children }: { children: number }) {
  return <span className="flex size-[18px] items-center justify-center rounded-full bg-danger text-[10px] leading-none font-medium text-white">{children}</span>;
}
