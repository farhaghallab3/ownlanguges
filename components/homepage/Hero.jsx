import Image from "next/image";

const Hero = () => {
  return (
    <div className="responsive-component flex flex-col md:flex-row justify-between items-center mt-8 md:mt-16">
      {/* right side */}
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl md:text-4xl font-bold md:text-start text-center">
          The Most Efficient Way to Learn a Language
        </h1>
        <p className="text-sm text-gray-500 md:text-start text-center mb-4">
          Talkpal is a GPT-powered AI language teacher. Boost your speaking,
          listening, writing, and pronunciation skills – Learn 5x Faster!
        </p>
        <button className="btn px-10 py-2 text-sm text-white rounded-xl w-fit hidden md:block">
          Get Started
        </button>
      </div>
      {/* leftside */}
      <div className="min-w-[255px] h-[360px] relative md:max-w-[40%]">
        <Image
          src="/vercel.svg" // Path relative to the public folder
          className="bg-black"
          fill
          alt="Description of my image"
        />
      </div>
      <button className="mx-auto rounded-[20px] bg-primary px-[60px] py-4 text-white transition-all hover:bg-[#1421AC] max-lg:px-[120px] max-md:w-full max-md:text-center w-full md:w-fit block md:hidden mt-4">
        Get Started
      </button>
    </div>
  );
};

export default Hero;
