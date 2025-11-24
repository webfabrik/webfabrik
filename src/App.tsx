import React from 'react';
import Hero from './components/Hero';
import FactorySection from './components/FactorySection';
import { ContactForm } from './components/ContactForm';

const App: React.FC = () => {
  return (
    <main>
      <Hero />

      <FactorySection
        title="Web Architecture"
        description="We build robust, scalable digital infrastructures. Like a well-oiled machine, our code is clean, efficient, and built to last. We use modern frameworks to ensure your factory runs smoothly."
        factoryPart="Architecture"
        align="left"
      />

      <FactorySection
        title="Design & Experience"
        description="A factory doesn't have to be cold. We craft user experiences that are as serene as the dunes. Beautiful, intuitive interfaces that guide your users through your digital product."
        factoryPart="Design"
        align="right"
      />

      <FactorySection
        title="Optimization & Scale"
        description="Continuous improvement is key. We monitor, analyze, and optimize your digital factory to ensure maximum output and performance. Your success is our production goal."
        factoryPart="Optimization"
        align="left"
      />

      <ContactForm />

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        background: 'var(--color-sand-300)',
        color: 'var(--color-factory-text)',
        opacity: 0.7
      }}>
        <p>&copy; {new Date().getFullYear()} Webfabrik. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default App;
