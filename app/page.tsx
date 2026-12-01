import { About } from "@/components/sections/About";
import { Advisors, Approach } from "@/components/sections/Approach";
import { Destinations } from "@/components/sections/Destinations";
import { Experiences } from "@/components/sections/Experiences";
import { Fleet } from "@/components/sections/Fleet";
import { Hero } from "@/components/sections/Hero";
import { Journal } from "@/components/sections/Journal";
import { Reviews } from "@/components/sections/Reviews";
import { Signature } from "@/components/sections/Signature";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Fleet />
        <Destinations />
        <Signature />
        <Experiences />
        <Approach />
        <Advisors />
        <Reviews />
        <Journal />
      </main>
    </>
  );
}
