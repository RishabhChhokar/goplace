"use client";
import { useState } from "react";
import HotelBooking from "./sub-components/HotelBooking";
import JourneyPlanner from "./sub-components/JourneyPlanner";
const sections = [
  { id: 0, name: "Book Hotel" },
  { id: 1, name: "Flight Booking" },
];
const HeroSectionNav = () => {
  const [activeSection, setActiveSection] = useState<number>(0);
  const toggleSection = (id: number) => {
    setActiveSection(id);
  };
  return (
    <section className="rounded-[8px] p-[60px] bg-white">
      <nav className="w-auto mb-[10px]">
        <ul className="flex border-b font-sans justify-between gap-3 text-[14px]">
          {sections.map((section) => {
            return (
              <li
                key={section.id}
                className={`w-[50%] text-center relative top-[1px]
                ${
                  activeSection === section.id
                    ? "text-[#fd779f] z-4 font-bold border-b-2 border-b-[#fd779f]"
                    : "text-black font-normal"
                }`}
              >
                <button
                  className="cursor-pointer"
                  onClick={() => toggleSection(section.id)}
                  type="button"
                >
                  {section.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <div>
        {activeSection === 0 && <JourneyPlanner />}
        {activeSection === 1 && <HotelBooking />}
      </div>
    </section>
  );
};
export default HeroSectionNav;
