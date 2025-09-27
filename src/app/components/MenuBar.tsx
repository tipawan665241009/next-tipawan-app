"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuBar() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/", icon: "/cil_home.png", alt: "Home" },
    { href: "/aboutme", icon: "/carbon_user-profile.png", alt: "aboutme" },
    { href: "/eduexp", icon: "/pajamas_project.png", alt: "pajamas_project.png" },
    { href: "/spec", icon: "/cib_when-i-work.png", alt: "cib_when-i-work.png" },
    { href: "/outline", icon: "/mdi_work-outline.png", alt: "mdi_work-outline.png" },
    { href: "/Vector", icon: "/Vector.png", alt: "Vector.png" },
    { href: "/Vectors", icon: "/svector.png", alt: "svector.png" },
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      {menuItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link key={item.href} href={item.href}>
            <Image
              src={item.icon}
              alt={item.alt}
              width={22}
              height={22}
              className={`transition duration-300 cursor-pointer 
                ${isActive ? "filter-orange opacity-100" : "opacity-70 hover:opacity-100"}`}
            />
          </Link>
        );
      })}
    </div>
  );
}
