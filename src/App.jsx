import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Starfield from './components/Starfield/Starfield';
import Missions from './components/Missions/Missions';
import News from './components/News/News';
import Apod from './components/Apod/Apod';
import Gallery from './components/Gallery/Gallery';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Starfield density={0.00006} />
      <Missions />
      <News />
      <Apod />
      <Gallery />
      <Footer />
    </>
  );
}

export default App;
