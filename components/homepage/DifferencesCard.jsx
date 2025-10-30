import Image from "next/image";

const DifferencesCard = ({ cardTitle, cardImage, cardDescription }) => {
  return (
    <div className="p-8 border flex flex-col items-start gap-4 h-full max-lg:max-w-[424px] border-gray-200 rounded-2xl">
      <div className="w-full rounded-2xl h-[360px] relative">
        <Image
          src="/vercel.svg"
          className="bg-black rounded-2xl"
          fill
          alt="Description of my image"
        />
      </div>
      <h2>{cardTitle}</h2>
      <p>{cardDescription}</p>
    </div>
  );
};

export default DifferencesCard;
