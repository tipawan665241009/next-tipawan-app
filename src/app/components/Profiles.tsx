import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Profiles() {
  return (
    <div
      className="
        border border-[#ff6b00]
        p-6 rounded-xl
        w-full md:w-64
        flex flex-col items-center
        font-sans
      "
    >
      <h2 className="text-lg font-bold mb-2 tracking-wide">
        <span className="text-[#ff6b00]">T</span>
        <span className="text-white">ipawan</span>
      </h2>

      <div className="relative w-32 h-32 mb-4">
        <Image
          src="/img.jpg"
          alt="Profile Picture"
          fill
          className="rounded-xl object-cover border border-[#ff6b00]"
        />
      </div>

      <p className="text-sm text-gray-300 mb-1">STU ID: 6652410009</p>
      <p className="text-sm text-gray-400 mb-5">Fullstack Web Developer</p>

      <div className="flex gap-4 text-lg mb-6 ">
        {[FaFacebook, FaInstagram, FaLinkedin, FaGithub].map((Icon, idx) => (
          <Icon
            key={idx}
            className="hover:text-[#ff6b00] cursor-pointer transition duration-200"
          />
        ))}
      </div>

<button
  className="
    bg-[#ff6b00]
    text-black font-semibold
    px-4 py-3
    rounded-none
  "
>
  HIRE ME !
</button>

    </div>
  );
}
