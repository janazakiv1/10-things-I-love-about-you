import { DATA } from './data';
import { useReveal, useArabicSupport } from './utils';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Playlist from './components/Playlist.jsx';
import Reasons from './components/Reasons.jsx';
import Details from './components/Details.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useReveal();
  useArabicSupport();
  return (
    <>
      <Hero meta={DATA.meta} hero={DATA.hero} />
      <Gallery {...DATA.gallery} />
      <Playlist {...DATA.playlist} />
      <Reasons {...DATA.reasons} />
      <Details {...DATA.details} />
      <Footer {...DATA.footer} />
    </>
  );
}
