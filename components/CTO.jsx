"use client";
import React, { useEffect, useRef, useState } from "react";

export default function CTO() {
  const [counts, setCounts] = useState({ users1: 0, users2: 0, users3: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCount();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCount = () => {
    const targets = { users1: 160, users2: 196, users3: 16 };
    const duration = 5000;
    const startTime = Date.now();

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        users1: Math.floor(targets.users1 * progress),
        users2: Math.floor(targets.users2 * progress),
        users3: Math.floor(targets.users3 * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    update();
  };

  return (
    <div ref={sectionRef} className="mx-30 my-30">
      <p className="text-5xl w-[800px]">Discover Our Comprehensive Financial Services</p>

      <div className="flex justify-end mt-10">
        <div className="bg-white flex gap-20 p-5 px-7 py-10 rounded-xl w-fit">
          <div>
            <p className="text-6xl mb-3">{counts.users1}+</p>
            <p>Users Globally</p>
          </div>
          <div>
            <p className="text-6xl mb-3">{counts.users2}+</p>
            <p>Users Globally</p>
          </div>
          <div>
            <p className="text-6xl mb-3">{counts.users3}M+</p>
            <p>Users Globally</p>
          </div>
        </div>
      </div>
    </div>
  );
}
