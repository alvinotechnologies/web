"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    eyebrow: "Empowering Businesses Through Technology",
    heading: (
      <>
        Technology That Helps Your{" "}
        <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 bg-clip-text text-transparent">
          Business Move Forward.
        </span>
      </>
    ),
    body: "Inquib helps small and medium-sized businesses strengthen their digital presence, simplify everyday operations, and discover better ways to grow through practical technology solutions.",
    sub: "From professional websites to business automation and custom software, we work with you to understand your challenges and build solutions around your needs.",
    primary: { label: "Discuss Your Project", href: "/contact" },
    secondary: { label: "Explore Our Services", href: "/services" },
  },
  {
    eyebrow: "Practical Solutions. Real Results.",
    heading: (
      <>
        We Build Software That{" "}
        <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 bg-clip-text text-transparent">
          Works for Your Business.
        </span>
      </>
    ),
    body: "Whether you need a professional website, an online store, or a custom business tool — we start by understanding your operations and build solutions that fit the way you actually work.",
    sub: "No unnecessary complexity. No jargon. Just practical technology that makes your day-to-day easier.",
    primary: { label: "View Our Services", href: "/services" },
    secondary: { label: "See Solutions", href: "/solutions" },
  },
  {
    eyebrow: "Your Technology Partner",
    heading: (
      <>
        Making Useful Technology{" "}
        <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 bg-clip-text text-transparent">
          Accessible to Every Business.
        </span>
      </>
    ),
    body: "We believe every business — regardless of size — deserves access to technology that actually helps them grow. Our team listens first, then recommends the right approach for your goals and budget.",
    sub: "Honest advice. Clear communication. Delivered on time.",
    primary: { label: "Get In Touch", href: "/contact" },
    secondary: { label: "About Us", href: "/about" },
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  /* Auto-advance every 5 seconds */
  useEffect(() => {
    const timer = setInterval(() => goTo((current + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [current]);

  function goTo(index: number) {
    if (index === current || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 350);
  }

  const slide = slides[current];

  return (
    <div className="flex flex-col h-full">
      {/* Sliding content */}
      <div
        className={`flex flex-col transition-all duration-350 ${
          animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
        style={{ transition: "opacity 350ms ease, transform 350ms ease" }}
      >
        {/* Eyebrow */}
        <span className="inline-flex items-center self-start gap-1.5 rounded-full border border-gray-300 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-[11px] sm:text-xs font-bold text-gray-600 mb-6 whitespace-nowrap">
          {slide.eyebrow}
        </span>

        {/* Heading */}
        <h1 className="text-[2rem] font-extrabold leading-[1.12] text-gray-900 sm:text-5xl lg:text-[3.8rem]">
          {slide.heading}
        </h1>

        {/* Body */}
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-600">
          {slide.body}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          {slide.sub}
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
          <Link
            href={slide.primary.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl w-full sm:w-auto"
            style={{ background: "linear-gradient(135deg,#0044bb,#0099ff)" }}
          >
            {slide.primary.label}
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href={slide.secondary.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-7 py-3.5 text-sm font-semibold text-gray-700 transition-all duration-200 hover:border-blue-300 hover:text-blue-600 w-full sm:w-auto"
          >
            {slide.secondary.label}
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Mobile service pills */}
        <div className="mt-8 lg:hidden flex flex-wrap gap-2">
          {["Websites","Web Apps","Mobile","Automation","E-commerce","Consulting"].map(l => (
            <span key={l} className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-600">
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Dot indicators */}
      <div className="mt-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 h-2.5 bg-blue-600"
                : "w-2.5 h-2.5 bg-gray-300 hover:bg-blue-300"
            }`}
          />
        ))}

        {/* Progress bar */}
        <div className="ml-2 flex-1 max-w-[80px] h-0.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            key={current}
            className="h-full bg-blue-500 rounded-full"
            style={{ animation: "progress 5s linear forwards" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </div>
  );
}
