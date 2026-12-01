"use client";

import React from "react";
import { PauseCircle } from "lucide-react";

export default function MaintenanceScreen() {
  return (
    <div className="flex w-full min-h-[55vh] flex-col items-center justify-center px-4 py-16 sm:py-24 text-center">
      <div className="w-full max-w-xl flex flex-col items-center">
        {/* Clean Paused Icon Badge */}
        <div className="mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-3xl border border-purple-300/60 bg-white/80 text-[#562EE7] shadow-md backdrop-blur-sm dark:border-[#3A3745] dark:bg-[#130E1F]/90 dark:text-[#A47DE5]">
          <PauseCircle className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} />
        </div>

        {/* Main Heading */}
        <h1 className="font-jost text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
          This Deployment is Temporarily Paused
        </h1>
      </div>
    </div>
  );
}

