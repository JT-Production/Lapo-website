// "use client";
// import { useEffect } from "react";

// export default function SmoothScroll() {
//   useEffect(() => {
//     let current = window.scrollY;
//     let target = window.scrollY;

//     let touchStartY = 0;

//     const speed = 0.1; // lower = slower scroll

//     /** Desktop wheel scrolling */
//     const onWheel = (e) => {
//       e.preventDefault();
//       target += e.deltaY;
//       target = Math.max(0, target);
//     };

//     /** Mobile Touch scrolling */
//     const onTouchStart = (e) => {
//       touchStartY = e.touches[0].clientY;
//     };

//     const onTouchMove = (e) => {
//       e.preventDefault();
//       const touchY = e.touches[0].clientY;
//       const delta = touchStartY - touchY;
//       target += delta * 1.4; // multiply to adjust sensitivity
//       touchStartY = touchY;
//     };

//     const animate = () => {
//       current += (target - current) * speed;
//       window.scrollTo(0, current);
//       requestAnimationFrame(animate);
//     };

//     window.addEventListener("wheel", onWheel, { passive: false });
//     window.addEventListener("touchstart", onTouchStart, { passive: false });
//     window.addEventListener("touchmove", onTouchMove, { passive: false });

//     animate();

//     return () => {
//       window.removeEventListener("wheel", onWheel);
//       window.removeEventListener("touchstart", onTouchStart);
//       window.removeEventListener("touchmove", onTouchMove);
//     };
//   }, []);

//   return null;
// }
