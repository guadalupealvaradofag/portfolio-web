import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import RotatingWords from '@/components/RotatingWords';
import ContentsIndex from '@/components/ContentsIndex';
import WorksGrid from '@/components/WorksGrid';
import Logofolio from '@/components/Logofolio';
import About from '@/components/About';
import Contact from '@/components/Contact';
import ProjectOverlay from '@/components/ProjectOverlay';
import RevealObserver from '@/components/RevealObserver';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <RotatingWords />
      <ContentsIndex />
      <WorksGrid />
      <Logofolio />
      <About />
      <Contact />
      <ProjectOverlay />
      <RevealObserver />
    </>
  );
}
