"use client";

import React from "react";
import { MAINTENANCE_MODE } from "@/config/maintenance";

export default function RunningAnnouncement() {
  const announcementText =
    "Current semester courses across all branches are live (5,070 papers / 264 courses). Remaining 6,000+ papers for subsequent semesters will be added in the coming weeks.";
  // 3 repetitions per track ensure full coverage on ultra-wide / 4K displays
  const announcementItems = [announcementText, announcementText, announcementText];

  if (MAINTENANCE_MODE) {
    return null;
  }

  return (
    <div className="relative z-[55] w-full overflow-hidden border-b border-purple-300/40 bg-gradient-to-r from-[#EDE8FF] via-[#E8EAFF] to-[#EDE8FF] py-2 text-xs font-medium text-purple-950 dark:border-purple-900/50 dark:from-[#170E2E] dark:via-[#130B26] dark:to-[#170E2E] dark:text-purple-200 select-none">
      <div className="relative flex w-full items-center">
        {/* Static Left Glowing Dot */}
        <div className="z-10 flex shrink-0 items-center pl-4 pr-3 bg-[#EDE8FF] dark:bg-[#170E2E]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
          </span>
        </div>

        {/* Marquee Running Container with Edge Mask */}
        <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]">
          <div className="animate-marquee flex items-center text-xs">
            {/* Track 1 */}
            <div className="flex shrink-0 items-center gap-8 pr-8">
              {announcementItems.map((text, index) => (
                <div key={`t1-${index}`} className="flex shrink-0 items-center gap-3">
                  <span>{text}</span>
                  <span className="text-purple-400 dark:text-purple-700 mx-2">•</span>
                </div>
              ))}
            </div>
            {/* Track 2 (Clone for infinite seamless loop) */}
            <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
              {announcementItems.map((text, index) => (
                <div key={`t2-${index}`} className="flex shrink-0 items-center gap-3">
                  <span>{text}</span>
                  <span className="text-purple-400 dark:text-purple-700 mx-2">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
