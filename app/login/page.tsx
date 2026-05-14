"use client";

import { useEffect, useState } from "react";
import { LoginSection } from "./loginSection";
import LandingPage from "./landingPage";

export default function Home() {


  return (
    <div className="min-h-screen">
  {/* Desktop: Split Layout */}
  <div className="hidden lg:flex h-screen">
    {/* Landing Page on the left - 70% width */}
    <div className="w-[70%] h-screen overflow-hidden">
      <LandingPage />
    </div>

    {/* Login on the right - 30% width */}
    <div className="w-[30%] h-screen flex items-center justify-center bg-white">
      <LoginSection />
    </div>
  </div>
</div>

  );
}
