const socialMedia = [
  {
    icon: "facebook",
    link: "https://www.facebook.com/",
  },
  {
    icon: "x",
    link: "https://x.com/",
  },
  {
    icon: "instagram",
    link: "https://www.instagram.com/",
  },
  {
    icon: "linkedin",
    link: "https://www.linkedin.com/",
  },
  {
    icon: "youtube",
    link: "https://www.youtube.com/",
  },
];

const GetInTouch = () => {
  return (
    <div className="responsive-component bg-[#F6F7FB] text-center py-8">
      <h2 className="text-2xl md:text-4xl font-bold">GET IN TOUCH WITH US</h2>
      <p>
        Talkpal is a GPT-powered AI language teacher. Boost your speaking,
        listening,
        <br /> writing, and pronunciation skills – Learn 5x Faster!
      </p>
      <div className="flex justify-center items-center mt-4">
        {socialMedia.map((social, index) => (
          <a
            key={index}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="size-4 rounded-full bg-black overflow-hidden text-white flex justify-center items-center w-8 h-8 mx-2"
          >
            {social.icon[0].toUpperCase()}
          </a>
        ))}
      </div>
    </div>
  );
};

export default GetInTouch;
