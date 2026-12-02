
import Opening from "../components/Opening";
import ScrollReveal from "../components/ScrollReveal";
import CoupleIntroduction from "../components/CoupleIntroduction";
import Weddinginvitation from "../components/WeddingInvitation";
import SaveTheDate from "../components/SaveTheDate";
import Countdown from "../components/Countdown";
import WeddingEvents from "../components/WeddingEvents";
import Venue from "../components/Venue";
import Gallery from "../components/Gallery";
import DressCode from "../components/DressCode";
import Gift from "../components/Gift";
import RSVP from "../components/RSVP";
import MusicPlayer from "../components/MusicPlayer";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <Opening>
      <ScrollReveal>
        <CoupleIntroduction />
        <Weddinginvitation />
        <SaveTheDate />
        <Countdown />
        <WeddingEvents />
        <Venue />
        <Gallery />
        <DressCode />
        <Gift />
        <RSVP />
        <MusicPlayer />
        <Footer />
      </ScrollReveal>
    </Opening>
  );
}
