//import Image from "next/image";
import HeroSectionNav from "@/components/home/HeroSectionNav";
export default function Home() {
  return (
    <section>
      <div className="bg-[#f0f3f5] mx-[20px] rounded-2xl flex flex-col items-center justify-center">
        <span className="text-[32px] font-inter py-10 tracking-loose leading-5 text-[#0d6a8f] font-extrabold text-center ">
          Welcome to goPlace, your ultimate travel companion.
        </span>
        <div className="w-full px-[30px] mt-[10px]">
          <HeroSectionNav />
        </div>
      </div>
    </section>
  );
}
