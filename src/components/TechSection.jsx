import OptimizedImage from "./OptimizedImage";

export default function TechSection() {
  return (
    <section className="bg-white flex flex-col items-center justify-center w-full relative px-[2rem] py-8 sm:py-12">
      <div className="tech-visual-block w-full relative">
        <OptimizedImage
          src="/assets/assets/bgdots.png"
          className="w-full sm:h-[20vw] h-[40vw] object-cover rounded-[1.5rem]"
          alt=""
        />
        <div className="overlaytext absolute top-[20%] left-1/2 z-10 w-full -translate-x-1/2 -translate-y-1/2 px-4">
          <h1 className="text-2xl text-center font-light tracking-tighter sm:text-4xl sm:font-bold">
            Technologies I work with
          </h1>
        </div>
      </div>
      <div className="tech-image-wrap w-full relative z-10 -mt-8 sm:-mt-14">
        <OptimizedImage
          src="/assets/assets/Untitled design.png"
          alt="Technologies"
          className="tech-stack-image object-cover w-1/2 sm:w-2/5 mx-auto"
        />
      </div>
    </section>
  );
}
