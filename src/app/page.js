
import Envelope from "../components/Envelope";
import CurtainReveal from "../components/CurtainReveal";
import CoupleIntroduction from "../components/CoupleIntroduction";
import WeddingInvitation from "../components/WeddingInvitation";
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
    <>
      <Envelope />
      <CurtainReveal />
      <CoupleIntroduction />
      <WeddingInvitation />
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
    </>
  );
}
