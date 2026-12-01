import Image from "next/image";
import type { Partner } from "@/lib/types";

/** White tile so dark and light logos both read on the dark site. */
export function LogoTile({ partner, className = "" }: { partner: Partner; className?: string }) {
  const tile = (
    <span
      className={`relative flex items-center justify-center rounded-xl bg-white p-4 shadow-[0_8px_30px_-14px_rgb(0_0_0/0.8)] ring-1 ring-white/10 transition duration-500 ease-cyber hover:-translate-y-1 hover:shadow-[0_14px_40px_-10px_rgb(40_161_239/0.7)] ${className}`}
    >
      <span className="relative block size-full">
        <Image src={partner.logo} alt={partner.name} fill sizes="224px" loading="eager" className="object-contain" />
      </span>
    </span>
  );
  return partner.url ? (
    <a href={partner.url} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
      {tile}
    </a>
  ) : (
    tile
  );
}
