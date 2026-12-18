"use client";

import { useEffect, useState } from "react";

import dynamic from "next/dynamic";

const FlyamorChatWidget = dynamic(() => import("./FlyamorChatWidget"), {
  ssr: false,
  loading: () => null,
});
const FlyamorEnquiryPopup = dynamic(() => import("./FlyamorEnquiryPopup"), {
  ssr: false,
  loading: () => null,
});

export default function DeferredWidgets() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId: number | undefined;
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 3500 });
    } else {
      const timer = window.setTimeout(start, 1800);
      return () => window.clearTimeout(timer);
    }
    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    };
  }, []);
  if (!ready) return null;
  return <><FlyamorChatWidget /><FlyamorEnquiryPopup /></>;
}
