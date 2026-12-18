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
    const browserWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    let idleId: number | undefined;
    let timerId: number | undefined;
    const start = () => setReady(true);
    if (typeof browserWindow.requestIdleCallback === "function") {
      idleId = browserWindow.requestIdleCallback(start, { timeout: 2500 });
    } else {
      timerId = window.setTimeout(start, 1200);
    }
    return () => {
      if (idleId !== undefined) browserWindow.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);;
  if (!ready) return null;
  return <><FlyamorChatWidget /><FlyamorEnquiryPopup /></>;
}
