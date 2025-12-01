import Image from "next/image";
import pattern from "../assets/images/Background pattern.png";
import logo from "../assets/images/lapo-logo.png";
import facebook from "../assets/images/facebook.png";
import linkedin from "../assets/images/linkedin.png";
import instagram from "../assets/images/instagram.png";
import twitter from "../assets/images/twitter.png";
import google from "../assets/images/Frame 76.png";
import app from "../assets/images/Frame 77.png";

const socialIcons = [
  { src: facebook, alt: "facebook", icon: facebook },
  { src: linkedin, alt: "linkedin", icon: linkedin },
  { src: instagram, alt: "instagram", icon: instagram },
  { src: twitter, alt: "twitter", icon: twitter },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#012413] text-white  w-full overflow-hidden mt-30 pt-10 ">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <Image
          src={pattern}
          alt="footer gradient"
          // height={1000}
          fill
          className="object-cover opacity-80"
        />
      </div>

      <div className="relative containe mx-auto px-4 md:px-4 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image
              src={logo}
              alt="logo"
              className="w-52"
              width={1000}
              height={1000}
            />
            {/* <h2 className="text-xl font-semibold">LAPO Microfinance Bank</h2> */}
          </div>
          <p className="text-gray-300 leading-relaxed max-w-xs">
            Empowering Your Projects, Enhancing Your Success, Every Step of the
            Way.
          </p>
          <div className="flex gap-3 mt-5">
            {socialIcons.map((icon, index) => (
              <button
                key={index}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
              >
                <Image
                  src={icon.icon}
                  alt={icon.alt}
                  className="w-5"
                  width={1000}
                  height={1000}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Home */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Home</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              "Product Features",
              "Benefits",
              "How To Use",
              "Key Features",
              "Pricing",
              "Testimonials",
              "FAQ's",
            ].map((item, index) => (
              <li
                key={index}
                className="hover:text-white cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* App */}
        <div>
          <h3 className="font-semibold text-lg mb-4">App</h3>
          <ul className="space-y-3 text-gray-300">
            {["Mobile App", "Desktop App", "How To Use"].map((item) => (
              <li
                key={item}
                className="hover:text-white cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* All Pages */}
        <div>
          <h3 className="font-semibold text-lg mb-4">All Pages</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              "Home",
              "App",
              "Blogs",
              "Blog Open",
              "Contact",
              "Privacy Policy",
              "404",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-white cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative container mx-auto  mt-12 flex flex-col md:items-center items-start  ">
          <div className="bg-white/10 backdrop-blur-lg p-6  rounded-2xl md:w-full md:min--[1000px] text-left md:text-right">
            <p className="text-white mb-4 font-medium text-center">
              Download our App
            </p>
            <div className="flex flex-col  gap-4 cursor-pointer">
              <Image
                src={google}
                alt="google play"
                className="w-[200px] "
                width={1000}
                height={1000}
              />
              <Image
                src={app}
                alt="app store"
                className="w-[200px]"
                width={1000}
                height={1000}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Download App */}

      {/* Bottom Row */}
      <div className="relative container mx-auto px-6 md:px-12 lg:px-20 mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm">
        <p>© 2025 LAPO MFB. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="cursor-pointer hover:text-white transition">
            Privacy Policy
          </span>
          <span className="cursor-pointer hover:text-white transition">
            Terms of Services
          </span>
        </div>
      </div>
    </footer>
  );
}
