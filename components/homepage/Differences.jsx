import React from "react";
import DifferencesCard from "./DifferencesCard";

const Differences = () => {
  return (
    <div className="responsive-component flex flex-col">
      <div className="grid gap-6 lg:grid-cols-3 max-md:grid-cols-1 place-items-center mt-8">
        <DifferencesCard
          cardDescription="Boost your speaking, listening, writing, and pronunciation skills – Learn 5x Faster!"
          cardImage="/vercel.svg"
          cardTitle="The Most Efficient Way to Learn a Language"
        />
        <DifferencesCard
          cardDescription="Boost your speaking, listening, writing, and pronunciation skills – Learn 5x Faster!"
          cardImage="/vercel.svg"
          cardTitle="The Most Efficient Way to Learn a Language"
        />
        <DifferencesCard
          cardDescription="Boost your speaking, listening, writing, and pronunciation skills – Learn 5x Faster!"
          cardImage="/vercel.svg"
          cardTitle="The Most Efficient Way to Learn a Language"
        />
      </div>
      <button className="mx-auto mt-[40px] rounded-[20px] bg-primary px-[60px] py-4 text-white transition-all hover:bg-[#1421AC] max-lg:px-[120px] max-md:w-full max-md:text-center w-full md:w-fit">
        Get Started
      </button>
    </div>
  );
};

export default Differences;
