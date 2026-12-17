"use client";
import AuthModal from "@/components/AuthModal";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { useState } from "react";

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const HandleAuthMode = () => {
    setIsAuthOpen((prev) => (prev === true ? (prev = false) : (prev = true)));
  };

  return (
    <main>
      <Navbar onAuth={HandleAuthMode} />
      <Hero />
      {isAuthOpen && <AuthModal onAuth={HandleAuthMode} />}
    </main>
  );
}
