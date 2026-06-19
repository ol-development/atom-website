"use client";

import { useEffect, useRef, useState } from "react";

export default function PageLoader() {
  const [show, setShow] = useState(false);
  const [exiting, setExiting] = useState(false);
  const dismissedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    sessionStorage.setItem("atom-loader-seen", "true");
    document.body.style.overflow = "";
    setExiting(true);
    setTimeout(() => setShow(false), 900);
  };

  useEffect(() => {
    const seen = sessionStorage.getItem("atom-loader-seen");
    if (!seen) {
      document.body.style.overflow = "hidden";
      setShow(true);
    }
  }, []);

  useEffect(() => {
    if (!show) return;
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      void v.play().catch(() => dismiss());
    }
    // Fallback: dismiss after 15s if video stalls
    const fallback = setTimeout(dismiss, 15000);
    return () => clearTimeout(fallback);
  }, [show]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] overflow-hidden bg-black"
      style={{
        transform: exiting ? "translateY(-100vh)" : "translateY(0)",
        transition: exiting
          ? "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)"
          : "none",
      }}
    >
      <video
        ref={videoRef}
        src="/a-tomorrow to a-tom animation.mp4"
        muted
        playsInline
        onEnded={dismiss}
        onError={dismiss}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
