"use client";
import { useState } from "react";

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  return (
    <div className="border border-gray-200 rounded-md mb-2">
      <button
        className="w-full p-4 flex justify-between items-center bg-gray-100 hover:bg-gray-200 focus:outline-none"
        onClick={onToggle}
      >
        <span className="font-semibold text-lg">{title}</span>
        <span className="text-gray-600 text-2xl">{isOpen ? "-" : "+"}</span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-4 bg-white">{content}</div>
      </div>
    </div>
  );
};

const Accordion = ({ items }) => {
  const [openItem, setOpenItem] = useState(null);

  const handleToggle = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <div className="w-full mx-auto my-8">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          title={item.title}
          content={item.content}
          isOpen={openItem === item.id}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
};

export default Accordion;
