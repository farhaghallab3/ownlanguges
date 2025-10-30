import Accordion from "./AccordionItem";

const FAQ = () => {
  const accordionData = [
    {
      id: 1,
      title: "How is Talkpal different from other language learning apps?",
      content:
        "Unlike other language learning apps, Talkpal uses the most advanced AI to create an interactive, fun and engaging language learning experience. Artificial Intelligence lets users achieve fluency with an active learning approach. Talkpal imitates real-life scenarios where users learn by interacting with an AI tutor.",
    },
    {
      id: 2,
      title: "What subscription options does Talkpal offer?",
      content:
        "Talkpal offers a free subscription with limited features and Talkpal Premium, which comes with no limitations and more advanced features. Talkpal Premium includes monthly or yearly payment options.",
    },
    {
      id: 3,
      title: "Can I cancel my Talkpal Premium subscription anytime?",
      content:
        "Yes, you can cancel your Talkpal Premium subscription at any time. After the cancelation, the subscription will end at the end of the subscription period.",
    },
    {
      id: 4,
      title: "Do you offer subscription options for educational institutions?",
      content:
        "Yes, we offer a platform to education institutions where they can purchase subscriptions for their students in bulk. For more information, please get in touch with us at business@talkpal.ai.",
    },
  ];

  return (
    <div className="flex items-center justify-center responsive-component w-full">
      <Accordion items={accordionData} />
    </div>
  );
};

export default FAQ;
