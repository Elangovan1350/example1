"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

gsap.registerPlugin(useGSAP);

const Button = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to(containerRef.current?.children || [], {
        rotate: 360,
        x: 100,
        y: 0,
        yoyo: true,
        duration: 1,
        repeat: -1,
        ease: "expo.inOut",
        stagger: 0.5,
        transformOrigin: "200% 0%",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="flex gap-5">
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
      <h1 className="inline-block" id="hello">
        Hello World
      </h1>
    </div>
  );
};

export default Button;
