import OptimizedImage from "./OptimizedImage";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full px-[1rem] mt-5 flex-col z-10 sm:flex items-center justify-center mb-[10%] align-center"
    >
      <OptimizedImage
        className="hidden sm:block sm:w-[5rem] absolute mr-[50rem] h-[5rem] mt-[-10]"
        src="/assets/assets/image 222.png"
        alt=""
      />
      <OptimizedImage
        className="hidden sm:block absolute mt-[-10] ml-[95%] sm:w-[5rem] mr-[20rem] h-[5rem]"
        src="/assets/assets/image 223.png"
        alt=""
      />
      <OptimizedImage
        className="hidden sm:block absolute mt-[20%] ml-[65%] sm:w-[5rem] mr-[30rem] h-[5rem]"
        src="/assets/assets/image 224.png"
        alt=""
      />
      <OptimizedImage
        className="hidden sm:block absolute mt-[18%] ml-[8%] sm:w-[5rem] mr-[30rem] h-[5rem]"
        src="/assets/assets/image 225.png"
        alt=""
      />

      <h6 className="font-bold flex w-full text-[1.4rem] tracking-[-2px] justify-center sm:text-4xl">
        {"{I BUILD DESIGN & EXPERIENCES}"}
      </h6>

      <p className="w-full px-0 tracking-tighter text-center leading-[-2] font-medium sm:leading-[1] sm:text-2xl sm:font-medium flex flex-col items-center sm:tracking-[-1px] sm:w-4/6">
        Frontend Developer skilled in React, JavaScript, and Tailwind CSS.
        Leverages AI and prompt engineering to deliver responsive, visually
        engaging, and efficient web solutions with strong problem-solving
        expertise.
        <a
          href="/assets/assets/Ashutosh_Sharma_3.pdf"
          download
          className="cursor-hover px-4 py-2 w-2/5 mt-4 bg-blue-500 text-white rounded hover:transition hover:duration-300 hover:bg-blue-600 hover:scale-105"
        >
          My Resume
        </a>
      </p>
    </section>
  );
}
