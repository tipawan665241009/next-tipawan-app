import Profiles from "../components/Profiles";
import Mbar from "../components/MenuBar";

export default function AboutMe() {
  return (
    <div className="bg-[#1a1a1a] p-10 rounded-2xl flex gap-10 items-start w-[900px] font-sans">
      
      {}
      <Profiles />

      {}
      <section className="flex-1">
        <h2 className="text-2xl font-bold mb-4">
          About <span className="text-[#ff6b00]">Me</span>
        </h2>

        <p className="text-gray-300 text-lg font-medium mb-4">
          I find fulfillment in blending visual design with the power of coding
          to create meaningful experiences.
        </p>

        <p className="text-gray-400">
          I’m passionate about crafting user-friendly, visually engaging digital
          products that merge aesthetics with functionality. My journey as a
          designer and developer is fueled by curiosity, continuous learning,
          and the desire to build things that make a difference.
        </p>
      </section>

      {}
      <Mbar />
    </div>
  );
}
