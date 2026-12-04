"use client";

import { trackContactClick } from "@/lib/track";

/** An <a> for WhatsApp / phone / email links that reports the click to GA4 / Meta. */
export function TrackedContactLink({
  channel,
  href,
  className,
  children,
  ariaLabel,
}: {
  channel: "whatsapp" | "phone" | "email";
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  const external = channel === "whatsapp";
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={() => trackContactClick(channel)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
