import OptimizedImage from "./OptimizedImage";

export default function HeroSection({ time }) {
  return (
    <>
      <section id="home">
        <div className="auto">
          <h1 className="text-4xl px-5 mt-5 sm:px-[5rem] sm:text-4xl">Hi,this is</h1>

          <h2 className="bg-text-image text-6xl tracking-[-6px] px-5 -ml-[3] -mt-3 font-bold bg-gradient-to-r bg-clip-text text-transparent py-0 sm:px-[5rem] sm:text-8xl">
            Ashutosh
          </h2>
        </div>

        <div className="w-full flex justify-center align-center">
          <div className="rightheadings flex justify-between gap-1 tracking-tighter px-[0rem] mt-5 font-medium items-center sm:flex sm:flex-wrap sm:w-2/3 sm:justify-center sm:text-2xl">
            <h4>
              <span className="timing w-[4rem]" aria-label="Current time">
                {time}
              </span>
            </h4>
            <div className="w-32 h-0.5 mt-1 bg-black" />
            <h3 className="text-2.0xl tracking-tighter ml-2 flex justify-end font-bold">
              Frontend Developer
            </h3>
          </div>
        </div>
      </section>

      <section className="w-full px-[1rem] aspect-[16/9] sm:mt-[-6%] sm:mb-[-6%] sm:p-2 sm:flex sm:items-center sm:justify-center">
        <OptimizedImage
          className="w-full h-full object-cover sm:w-7/10 sm:h-7/10"
          src="/assets/assets/My_Image_2.png"
          alt="My"
          loading="eager"
          fetchPriority="high"
        />
      </section>
    </>
  );
}
