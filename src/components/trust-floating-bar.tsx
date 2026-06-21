"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const aiPartners = [
  { name: "Meta AI", className: "font-semibold text-foreground" },
  {
    name: "Claude",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D97757] text-[10px] text-white">
        ✦
      </span>
    ),
  },
  {
    name: "ChatGPT",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-[#10A37F] text-[9px] font-bold text-white">
        AI
      </span>
    ),
  },
  {
    name: "Jukebox",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-zinc-900 text-[9px] font-bold text-white dark:bg-white dark:text-zinc-900">
        AI
      </span>
    ),
  },
  {
    name: "Bard",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center text-sm">✨</span>
    ),
  },
  {
    name: "Gemini",
    className: "bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text font-semibold text-transparent",
  },
  {
    name: "DALL·E 2",
    icon: (
      <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-zinc-900 text-[8px] font-bold text-white dark:bg-white dark:text-zinc-900">
        AI
      </span>
    ),
  },
];

function RatingStars({ color }: { color: "red" | "yellow" }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5 fill-current",
            color === "red" ? "text-red-500" : "text-yellow-400"
          )}
        />
      ))}
    </span>
  );
}

export function TrustFloatingBar() {
  return (
    <div className="relative z-20 -mt-10 sm:-mt-14 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.5rem] border border-border/60 bg-white shadow-[0_-8px_40px_rgba(0,0,0,0.08)] dark:bg-zinc-950 dark:shadow-[0_-8px_40px_rgba(0,0,0,0.4)]">
          {/* Ratings row */}
          <div className="flex flex-col items-center justify-center gap-3 border-b border-border/50 px-4 py-5 sm:flex-row sm:gap-6 sm:py-6">
            <p className="text-center text-sm text-muted-foreground sm:text-base">
              <span className="font-medium text-foreground">Top-rated on</span>{" "}
              <span className="font-bold text-[#17313B] dark:text-white">
                Clutch
              </span>
            </p>
            <div className="flex items-center gap-2">
              <RatingStars color="red" />
              <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                4.8 RATING
              </span>
            </div>
            <span className="hidden text-muted-foreground sm:inline">&</span>
            <p className="text-center text-sm text-muted-foreground sm:text-base">
              <span className="bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text font-bold text-transparent">
                Google
              </span>
            </p>
            <div className="flex items-center gap-2">
              <RatingStars color="yellow" />
              <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                4.5 RATING
              </span>
            </div>
          </div>

          {/* AI partners row */}
          <div className="overflow-x-auto px-4 py-5 sm:px-8 sm:py-6">
            <div className="flex min-w-max items-center justify-center gap-6 sm:gap-10 mx-auto">
              {aiPartners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground whitespace-nowrap"
                >
                  {partner.icon}
                  <span className={partner.className}>{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
