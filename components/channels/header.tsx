"use client";

import Image from "next/image";
import { useState } from "react";
import { Skeleton } from "../ui/skeleton";

interface HeaderProps {
  bannerUrl?: string;
  profileUrl?: string;
}
const Header = ({ bannerUrl, profileUrl }: HeaderProps) => {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative w-full h-32 sm:h-48 overflow-hidden rounded-t-xl">
      {loading && bannerUrl && (
        <Skeleton className="absolute inset-0 rounded-none" />
      )}
      {bannerUrl && (
        <Image
          className={`w-full object-cover object-center transition-opacity duration-500 ${
            loading ? "opacity-0" : "opacity-100"
          }`}
          fill
          src={bannerUrl}
          alt="Channel Banner"
          onLoad={() => setLoading(false)}
          onError={() => setLoading(false)}
          sizes="100vw"
        />
      )}
      {profileUrl && (
        <Image
          className="absolute object-cover object-center rounded-full bottom-1 left-1 sm:bottom-5 sm:left-5 "
          width={100}
          height={100}
          src={profileUrl || ""}
          alt="Channel Banner"
        />
      )}
    </div>
  );
};

export default Header;
