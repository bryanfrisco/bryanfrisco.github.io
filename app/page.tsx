import Nav from '@/components/Nav';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Work from '@/components/Work';
import MoreProjects from '@/components/MoreProjects';
import Experience from '@/components/Experience';
import Stack from '@/components/Stack';
import Beyond from '@/components/Beyond';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import SkipLink from '@/components/SkipLink';

export default function Home() {
  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <MoreProjects />
        <Experience />
        <Stack />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
