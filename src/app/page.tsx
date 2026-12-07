import Hero from '@/ui/sections/Hero/Hero';
import WorkList from '@/ui/sections/WorkList/WorkList';
import Lab from '@/ui/sections/Lab/Lab';
import About from '@/ui/sections/About/About';
import Contact from '@/ui/sections/Contact/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <WorkList />
      <Lab />
      <About />
      <Contact />
    </main>
  );
}
