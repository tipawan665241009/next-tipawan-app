import Profiles from "./components/Profiles";
import Mbar from "./components/MenuBar";

export default function AboutMe() {
  return (
    <div className="bg-[#1a1a1a] p-10 rounded-2xl flex gap-10 items-start w-[900px]">
      {}
      <Profiles />

      {}
      <div className="flex-1">
        <h2 className="font-sans text-xl font-bold mb-4">
          Lets Work <span className="text-[#ff6b00]">Tipawan !</span>
        </h2>

        <h1 className="font-sans text-2xl font-bold mb-4">
          Hi From <span className="text-[#ff6b00]">Tipawan</span>
        </h1>

        <h4 className="font-sans text-lg font-bold mb-4">
          Interactive Designer & Fullstack Web Developer
        </h4>

        <p className="text-gray-400 mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto earum voluptates obcaecati corrupti voluptatem.
        </p>

        {}
        <div className="flex gap-10">
          <div>
            <h3 className="text-2xl font-bold text-[#ff6b00]">3+</h3>
            <p className="text-gray-400">Years of Experience</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#ff6b00]">10+</h3>
            <p className="text-gray-400">Projects Completed</p>
          </div>
        </div>
      </div>

      {}
      <Mbar />
    </div>
  );
}
