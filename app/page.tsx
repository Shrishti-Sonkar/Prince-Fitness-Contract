import HeroScroll from "@/components/HeroScroll";
import AthleteMorph from "@/components/AthleteMorph";
import Programs from "@/components/Programs";
import Trainers from "@/components/Trainers";
import Gallery from "@/components/Gallery";
import Stats from "@/components/Stats";
import RotatingObject from "@/components/RotatingObject";
import LocationContact from "@/components/LocationContact";

export default function Home() {
  return (
    <main className="bg-background">
      <HeroScroll />
      <AthleteMorph />
      <Programs />
      <Trainers />
      <Gallery />
      <Stats />
      <RotatingObject />
      <LocationContact />
    </main>
  );
}
