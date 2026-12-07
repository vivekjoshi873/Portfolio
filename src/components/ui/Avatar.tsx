"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";

export function Avatar({ hasAvatar }: { hasAvatar: boolean }) {
  const [failed, setFailed] = useState(false);

  if (!hasAvatar || failed) {
    return (
      <div
        aria-hidden
        className="flex size-24 shrink-0 items-center justify-center rounded-[16px] border border-border bg-card font-serif text-[32px]"
      >
        {profile.initials}
      </div>
    );
  }

  return (
    <Image
      src={profile.avatar}
      alt={profile.name}
      width={96}
      height={96}
      priority
      className="size-24 shrink-0 rounded-[16px] border border-border object-cover"
      onError={() => setFailed(true)}
    />
  );
}
