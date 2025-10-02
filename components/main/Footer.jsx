import styles from "../style";
import { footerLinks, socialMedia } from "../../lib/constants";
import Logo from "./MainMenu/Logo";
import Link from "next/link";

export default function Footer() {
  return (
    <section className={`${styles.flexCenter} ${styles.paddingY} flex-col px-5`}>
      <div className={`${styles.flexStart} md:flex-row flex-col mb-8 w-full`}>
        <div className="flex-1 flex flex-col justify-start mr-10">
          <Logo />
        </div>

        <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap md:mt-0 mt-10">
          {footerLinks.map((footerlink) => (
            <div
              key={footerlink.title}
              className="flex flex-col my-4 min-w-[150px]"
            >
              <h4 className="font-poppins font-medium text-[19px] leading-[27px]">
                {footerlink.title}
              </h4>
              <ul>
                {footerlink.links.map((item, index) => (
                  <li
                    key={item.name}
                    className={`font-poppins font-normal text-[16px] leading-[24px] text-dimWhite hover:text-secondary cursor-pointer hover:underline hover:underline-offset-3 underline underline-offset-2 hover:text-cyan-600 ${
                      index !== footerLinks.length - 1 ? "mb-4" : "mb-0"
                    }`}
                  >
                    <Link href={`${item.link}`}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full flex justify-between items-center md:flex-row flex-col pt-6 border-t-[1px] border-t-[#3f3e45]">
        <p className="font-poppins font-normal text-center text-[18px] leading-[27px]">
          <span className="text-[20px]">&copy;</span> 2025 Next.js DigiStore. All Rights
          Reserved.
        </p>

        <div className="flex flex-row md:mt-0 mt-6">
          {socialMedia.map((social, index) => (
            <a href={social.link} key={social.id}>
              <img
                src={social.icon}
                alt={social.id}
                className={`w-[21px] h-[21px] object-contain cursor-pointer bg-gray-900 ${
                  index !== socialMedia.length - 1 ? "mr-6" : "mr-0"
                }`}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
