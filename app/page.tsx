import HeroMain from "@/components/home/HeroMain";
import WhoWeAre from "@/components/home/WhoWeAre";
import WherePlayed from "@/components/home/WherePlayed";
import UpcomingEvents from "@/components/home/UpcomingEvents";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Human Wannabes",
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroMain />
      <UpcomingEvents />
      <WhoWeAre />
      <WherePlayed />
    </div>
  );
}
