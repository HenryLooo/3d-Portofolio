import React, { useState } from "react";

import { styles } from "../styles";
import { navLinks } from "../constants/constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  return (
    <nav
      className={`
      ${styles.paddingX} w-full flex
      items-center py-5 fixed top-0 z-50
      glass
    `}
    >
      <div
        className="w-full flex justify-between
      items-center max-w-7xl mx-auto"
      >
        <a
          href="#"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img
            src={logo}
            alt="logo"
            className="w-9
            h-9 object-contain"
          />
          <p
            className="text-white text-[18px]
            font-bold cursor-pointer flex"
          >
            Henry &nbsp;
            <span className="sm:block hidden text-secondary">
              | Computer Science Undergraduate
            </span>
          </p>
        </a>
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title ? "text-[#00d4ff]" : "text-secondary"
              } hover:text-[#00d4ff] text-[18px] font-medium cursor-pointer`}
              onClick={
                link.id == "cv"
                  ? () => {
                      window.open("../Henry_Liu_CV_2025.pdf", "_blank");
                    }
                  : () => setActive(link.title)
              }
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>

        <div
          className="sm:hidden flex flex-1 justify-end
        items-center"
        >
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${!toggle ? "hidden" : "flex"} p-6
          glass absolute top-20 right-0
          mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title ? "text-[#00d4ff]" : "text-secondary"
                  } font-poppins font-medium
                    cursor-pointer text-[16px]`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(link.title);
                  }}
                >
                  <a href={`#${link.id}`}>{link.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
