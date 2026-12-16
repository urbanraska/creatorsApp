import Image from "next/image";

/** SVG icons exported from Figma live in /public/assets. */
export function Icon({ name, size, className }: { name: string; size: number; className?: string }) {
  return <Image src={`/assets/${name}.svg`} width={size} height={size} alt="" className={className} unoptimized />;
}
