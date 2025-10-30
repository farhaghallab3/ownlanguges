import Differences from "@/components/homepage/Differences";
import FAQ from "@/components/homepage/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import Hero from "@/components/homepage/Hero";

export default function Home() {
  return (
    <h1>
      <Hero />
      <Differences />
      <FAQ />
      <GetInTouch />
    </h1>
  );
}
