import Profiles from "../components/Profiles";
import Mbar from "../components/MenuBar";

export default function EduExp() {
  return (
    <div className="bg-[#1a1a1a] p-10 rounded-2xl flex gap-10 items-start w-[900px] font-sans">
      
      {}
      <Profiles />

      {}
      <section className="flex-1">
        <h2 className="text-2xl font-bold mb-8">
          Education <span className="text-[#ff6b00]">& Experience</span>
        </h2>

        {}
        <div className="mb-8">
          <p className="text-[#ff6b00] text-sm font-medium">2022 - Present</p>
          <h3 className="font-semibold">UI/UX Designer</h3>
          <p className="text-gray-400 text-sm mb-2">Freelance</p>

          <h3 className="font-semibold">Fullstack Web Developer</h3>
          <p className="text-gray-400 text-sm">Freelance</p>
        </div>

        {}
        <div className="mb-8">
          <p className="text-gray-400 text-sm">2022 - 2025</p>
          <h3 className="font-semibold">
            Bachelor of Technology in Digital and Innovation
          </h3>
          <p className="text-gray-400 text-sm">
            Southeast Asia University
          </p>
        </div>

        {}
        <div>
          <p className="text-gray-400 text-sm">2016 - 2021</p>
          <h3 className="font-semibold">High School</h3>
          <p className="text-gray-400 text-sm">
            Taweethapisek School
          </p>
        </div>
      </section>

      {}
      <Mbar />
    </div>
  );
}
