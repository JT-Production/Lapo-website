import Image from "next/image";
import Link from "next/link";

import pattern from "../assets/images/Background pattern.png";
import logo from "../assets/images/lapo-logo.png";
import facebook from "../assets/images/facebook.png";
import linkedin from "../assets/images/linkedin.png";
import instagram from "../assets/images/instagram.png";
import twitter from "../assets/images/twitter.png";
import google from "../assets/images/Frame 76.png";
import app from "../assets/images/Frame 77.png";

const socialIcons = [
  { src: facebook, alt: "facebook", href: "https://facebook.com" },
  { src: linkedin, alt: "linkedin", href: "https://linkedin.com" },
  { src: instagram, alt: "instagram", href: "https://instagram.com" },
  { src: twitter, alt: "twitter", href: "https://twitter.com" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#012413] text-white w-full overflow-hidden mt-30 pt-10">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <Image
          src={pattern}
          alt="footer gradient"
          fill
          className="object-cover opacity-80"
        />
      </div>

      <div className="relative containe mx-auto px-4 md:px-4 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Link href="/">
              <Image
                src={logo}
                alt="logo"
                className="w-52 cursor-pointer"
                width={1000}
                height={1000}
              />
            </Link>
          </div>

          <p className="text-gray-300 leading-relaxed max-w-xs">
            Empowering Your Projects, Enhancing Your Success, Every Step of the
            Way.
          </p>

          <div className="flex gap-3 mt-5">
            {socialIcons.map((icon, index) => (
              <Link key={index} href={icon.href} target="_blank">
                <button className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition">
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    className="w-5"
                    width={1000}
                    height={1000}
                  />
                </button>
              </Link>
            ))}
          </div>
        </div>

        {/* Home */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Products</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              { label: "Savings", href: "/products/save" },
              { label: "Cards", href: "/products/card" },
              { label: "Loans", href: "/products/easy-access" },
              { label: "PoS", href: "/" },
              { label: "Digital Banking", href: "/products/mobile-app" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="hover:text-white cursor-pointer transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              { label: "About Us", href: "/about" },
              { label: "Careers", href: "/career" },
              { label: "Resources", href: "/resources" },
              { label: "Awards", href: "/about" },
              { label: "Board and Executives", href: "/about" },
              { label: "Sustainability", href: "/sustainability" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  href={item.href}
                  className="hover:text-white cursor-pointer transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* App */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Media</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              { label: "Articles", href: "/stories" },
              { label: "Gallery", href: "/press" },
              { label: "Press Release", href: "/newsroom" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-white cursor-pointer transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* All Pages */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              { label: "Email", href: "/contact" },
              { label: "Support", href: "/contact" },
              { label: "Branch Locator", href: "/contact" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-white cursor-pointer transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Download App */}
        <div className="relative container mx-auto mt-12 flex flex-col md:items-center items-start">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl md:w-full text-left md:text-right">
            <p className="text-white mb-4 font-medium text-center">
              Download our App
            </p>

            <div className="flex flex-col gap-4 cursor-pointer">
              <Link href="https://play.google.com" target="_blank">
                <Image
                  src={google}
                  alt="google play"
                  className="w-[200px]"
                  width={1000}
                  height={1000}
                />
              </Link>

              <Link href="https://apple.com/app-store" target="_blank">
                <Image
                  src={app}
                  alt="app store"
                  className="w-[200px]"
                  width={1000}
                  height={1000}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="relative container mx-auto px-6 md:px-12 lg:px-20 mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm">
        <p>© 2025 LAPO MFB. All rights reserved.</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <Link
            href="/privacy-policy"
            className="cursor-pointer hover:text-white transition"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            className="cursor-pointer hover:text-white transition"
          >
            Terms of Services
          </Link>
        </div>
      </div>
    </footer>
  );
}
