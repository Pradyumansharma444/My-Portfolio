import { useEffect, useState, lazy, Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

// Lazy-load heavy 3D scene to reduce initial bundle.
const Background3D = lazy(() => import('@/components/Background3D'));

const Index = () => {
  const [heroAnimationKey, setHeroAnimationKey] = useState(0);
  const [aboutAnimationKey, setAboutAnimationKey] = useState(0);
  const [techAnimationKey, setTechAnimationKey] = useState(0);
  const [projectsAnimationKey, setProjectsAnimationKey] = useState(0);
  const [experienceAnimationKey, setExperienceAnimationKey] = useState(0);
  const [contactAnimationKey, setContactAnimationKey] = useState(0);

  useEffect(() => {
    document.title = 'Pradyuman Sharma | Full Stack Developer Portfolio';
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-[#030712] min-h-screen relative transition-colors duration-500">
      <ScrollProgress />
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>
      <div className="relative z-10">
        <Navigation
          onHomeClick={() => setHeroAnimationKey((p) => p + 1)}
          onAboutClick={() => setAboutAnimationKey((p) => p + 1)}
          onTechClick={() => setTechAnimationKey((p) => p + 1)}
          onProjectsClick={() => setProjectsAnimationKey((p) => p + 1)}
          onExperienceClick={() => setExperienceAnimationKey((p) => p + 1)}
          onContactClick={() => setContactAnimationKey((p) => p + 1)}
        />
        <main>
          <Hero animationKey={heroAnimationKey} onAboutClick={() => setAboutAnimationKey((p) => p + 1)} />
          <About animationKey={aboutAnimationKey} />
          <TechStack animationKey={techAnimationKey} />
          <Projects animationKey={projectsAnimationKey} />
          <Experience animationKey={experienceAnimationKey} />
          <Contact animationKey={contactAnimationKey} />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
