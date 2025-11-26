"use client";
import React, { useEffect, useRef, useState } from "react";
import savings from "../assets/images/savings.png";
import { FiBox } from "react-icons/fi";
import { p } from "framer-motion/client";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import Image from "next/image";
export default function Discover() {
    const data = [
        {
            title: "7 Ways to Grow Your Savings",
            list: [
                {
                    icon: <FiBox />,
                    point: "High-Interest Returns",
                },
                {
                    icon: <FiBox />,
                    point: "Flexible Savings Plans",
                },
                {
                    icon: <FiBox />,
                    point: "Automatic Saving",
                },
            ],
            img: savings,
        },
        {
            title: "7 Ways to Grow Your Savings",
            list: [
                {
                    icon: <FiBox />,
                    point: "High-Interest Returns",
                },
                {
                    icon: <FiBox />,
                    point: "Flexible Savings Plans",
                },
                {
                    icon: <FiBox />,
                    point: "Automatic Saving",
                },
            ],
            img: savings,
        },
        {
            title: "7 Ways to Grow Your Savings",
            list: [
                {
                    icon: <FiBox />,
                    point: "High-Interest Returns",
                },
                {
                    icon: <FiBox />,
                    point: "Flexible Savings Plans",
                },
                {
                    icon: <FiBox />,
                    point: "Automatic Saving",
                },
            ],
            img: savings,
        },
    ];

    const containerRef = useRef(null);
    const [index, setIndex] = useState(0);
    const autoScrollTime = 3000;
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, autoScrollTime);

        return () => clearInterval(interval);
    }, [index]);

    const goToIndex = (i) => {
        setIndex(i);
        const width = containerRef.current.clientWidth;
        containerRef.current.scrollTo({
            left: width * i,
            behavior: "smooth",
        });
    };

    const nextSlide = () => {
        goToIndex((index + 1) % data.length);
    };

    const prevSlide = () => {
        goToIndex(index === 0 ? data.length - 1 : index - 1);
    };

    const handleDragStart = (e) => {
        isDragging.current = true;
        containerRef.current.classList.add("cursor-grabbing");
        startX.current = e.pageX || e.touches[0].pageX;
        scrollLeft.current = containerRef.current.scrollLeft;
    };

    const handleDragMove = (e) => {
        if (!isDragging.current) return;
        const x = e.pageX || e.touches[0].pageX;
        const walk = (x - startX.current) * 1.2;
        containerRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const handleDragEnd = () => {
        isDragging.current = false;
        containerRef.current.classList.remove("cursor-grabbing");

        const width = containerRef.current.clientWidth;
        const newIndex = Math.round(containerRef.current.scrollLeft / width);
        goToIndex(newIndex);
    };

    return (
        <div className="lg:mx-30 md:mx-8 mx-4">
            <p className="text-2xl md:text-4xl lg:text-5xl text-center py-6 md:py-10">
                Discover Our Comprehensive <br /> Financial Services
            </p>
            <div
                ref={containerRef}
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
                className="bg-white w-full overflow-x-hidden snap-x snap-mandatory p-4 md:p-6 flex gap-6 px-6 md:px-4 py-6 scrollbar-hide rounded-2xl md:rounded-4xl"
            >
                {data.map((details, index) => (
                    <div className={`min-w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-2 px-4 md:px-10 ${index === 1 ? "ml-4" : ""}`} key={index}>
                        <div className="space-y-6 md:space-y-10">
                            <p className="text-2xl md:text-3xl lg:text-4xl md:w-[400px] mt-5">
                                {details.title}
                            </p>
                            <ul className="space-y-4">
                                {details.list.map((item, index) => (
                                    <li
                                        className="flex gap-2 items-center border-zinc-200 border-b-1 py-5 text-sm md:text-base"
                                        key={index}
                                    >
                                        {item.icon} {item.point}
                                    </li>
                                ))}
                            </ul>
                            <button className="px-6 md:px-8 py-2 md:py-3 bg-primary text-white rounded-lg md:rounded-xl text-sm md:text-base">
                                Get started
                            </button>
                        </div>

                        <div className="place-self-center md:place-self-end">
                            <Image
                                src={details.img}
                                alt={details.title}
                                width={1000}
                                height={1000}
                                className="h-[300px] w-[280px] md:h-[400px] md:w-[350px] lg:h-[500px] lg:w-[400px] object-cover rounded-2xl md:rounded-3xl md:block hidden"
                            />
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex gap-3 mt-4 justify-end">
                <button
                    onClick={prevSlide}
                    className="bg-black shadow p-3 md:p-5 rounded-full z-20 text-white cursor-pointer"
                >
                    <BiChevronLeft size={20} className="md:w-6 md:h-6" />
                </button>

                <button
                    onClick={nextSlide}
                    className="bg-black shadow p-3 md:p-5 rounded-full z-20 text-white cursor-pointer"
                >
                    <BiChevronRight size={20} className="md:w-6 md:h-6" />
                </button>
            </div>
        </div>
    );
}
