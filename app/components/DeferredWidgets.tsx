"use client";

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
  return (
    <>
      <FlyamorChatWidget />
      <FlyamorEnquiryPopup />
    </>
  );
}
