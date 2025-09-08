import Link from "next/link";
import { PersonIcon, HamburgerMenuIcon } from "@radix-ui/react-icons";
const Header = () => {
  return (
    <header>
      <nav className="px-[20px] py-[20px] rounded-[2px]">
        <ul className="flex justify-between text-[14px] font-bold ">
          <li className="flex items-center gap-2">
            <HamburgerMenuIcon className="w-[25px] h-[18px]"/>
            <Link href="/">
              <span className="text-[#0d6a8f] text-[16px]">Go</span>
              <span className="text-[#fd779f] text-[16px]">Place</span>
            </Link>
          </li>
          <li>
            <ul className="flex items-center gap-4">
              <li>
                <input
                  type="text"
                  className="border pl-[10px] p-[3px] w-full font-normal text-[10px] rounded-[5.7px] placeholder:text-[10px]"
                  placeholder="Search"
                />
              </li>
              <li>
                <Link href="/login">
                  <PersonIcon className="w-[25px] bg-blue" />
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;
