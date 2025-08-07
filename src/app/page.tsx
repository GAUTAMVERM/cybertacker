import Image from "next/image";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import { ImageCarousel } from "@/components/Carousel";
import {FeatureCard} from "@/components/FeatureCard";
import LogoStrip from "@/components/LogoStrip";
import BreachCTA from "@/components/BreachCta";

export default function Home() {
  return (<>
  <section className="w-full "><NavBar/></section>
  <section><Hero/></section>
  <section><ImageCarousel/></section>
 <section className="px-6 py-10 mt-30">
  {/* Heading */}
  <h2 className="text-4xl font-semibold text-center mb-8">
    Secure Every Aspect of Your Organization
  </h2>

  {/* Feature Cards */}
  <div className="flex flex-wrap justify-around gap-6  p-6 mb-8">
    <FeatureCard
      title="Protect Everything"
      imageUrl="/assetsfc/shield.png"
      description="Comprehensive security coverage for data, apps, and devices."
    />
    <FeatureCard
      title="Unlock the power"
      imageUrl="/assetsfc/power.jpeg"
      description="Empower your IT team with seamless access control."
    />
    <FeatureCard
      title="Secure More, Spend Less"
      imageUrl="/assetsfc/money.jpg"
      description="Optimize your security investments without compromise."
    />
    <FeatureCard
      title="24/7 Monitoring"
      imageUrl="/assetsfc/monitor.jpg"
      description="Always-on protection and alerts for real-time threats."
    />
    <FeatureCard
      title="Threat Intelligence"
      imageUrl="/assetsfc/threta.png"
      description="Stay ahead of evolving cyber threats with intelligent insights."
    />
    <FeatureCard
      title="Red Team Services"
      imageUrl="/assetsfc/redteam.png"
      description="Simulate real-world attacks and strengthen your defenses."
    />
  </div>

  {/* Explore Button */}
  <div className="flex justify-center">
    <button className="bg-[#008D97] hover:bg-[#007780] text-white px-6 py-2 rounded-lg transition">
      Explore All
    </button>
  </div>
</section>
<section>
  <div className="text-center mb-8">
    <h2 className="text-[48px] font-semibold text-gray-800">Trusted Partners</h2>
  </div>
    <LogoStrip />

</section>

<section>
  <BreachCTA />
</section>
  </>
  )
}
