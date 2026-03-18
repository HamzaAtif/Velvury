"use client";

import { useState, useEffect } from "react";
import { differenceInDays } from "date-fns";

export function EidCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    // Target Eid date: March 21, 2026
    const targetDate = new Date("2026-03-21T00:00:00+05:00");
    const today = new Date();
    const diff = differenceInDays(targetDate, today);
    setDays(diff > 0 ? diff : 0);
  }, []);

  if (days === null) return null;

  return (
    <div className="bg-[#800000] text-center py-2 px-4 shadow-sm text-white">
      <p className="font-medium text-sm sm:text-base">
        ✨ Only <span className="font-bold text-[#D4AF37]">{days} days</span> until Eid – <span className="font-bold">40% OFF Specials!</span> ✨
      </p>
    </div>
  );
}
