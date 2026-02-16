"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { OctagonX} from "lucide-react";

interface BackBtnProps {
  fallbackPath?: string;
  className?: string;
}

export default function BackBtn({
  fallbackPath = "/",
  className = "",
}: BackBtnProps) {
  const router = useRouter();

  const handleBack = useCallback(() => {
    // Check if browser has history
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackPath);
    }
  }, [router, fallbackPath]);

  return (
    <button
      onClick={handleBack}
      className={`p-2 cursor-pointer rounded-full ${className}`}
    >
      <OctagonX  className="w-6 h-6 text-foreground" />
    </button>
  );
}
