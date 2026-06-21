import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { box: "h-8 w-8", image: 32, text: "text-base" },
  md: { box: "h-9 w-9", image: 36, text: "text-lg" },
  lg: { box: "h-11 w-11", image: 44, text: "text-xl" },
};

export function Logo({ showText = true, size = "md", className }: LogoProps) {
  const s = sizes[size];

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg shadow-lg shadow-blue-600/20",
          s.box
        )}
      >
        <Image
          src="/logo.svg"
          alt={`${siteConfig.name} logo`}
          width={s.image}
          height={s.image}
          className="h-full w-full object-cover"
          priority
        />
      </span>
      {showText && (
        <span className={cn("font-semibold tracking-tight", s.text)}>
          {siteConfig.name}
        </span>
      )}
    </span>
  );
}
