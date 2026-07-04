'use-client'
import { useEffect, useRef, useState } from 'react';
import './App.css'
import PlantInfoCard from './components/PlantInfoCard';
import PlantSelector from './components/PlantSelector';
import { plants } from './models/Plant';
import NewsletterSection from './components/NewsletterSection';
import CareGuideSection from './components/CareGuideSection';
import { seasons } from './models/Season';
import RewardsSection from './components/RewardsSection';
import RecommendationsSection from './components/RecommendationsSection';
import { recommendations } from './models/PlantRecomendation';
import TopBar from './components/TopBar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import AnimatedBranch from './components/AnimatedLeaf';
import { motion } from 'framer-motion';

function App() {
const [selectedIndex, setSelectedIndex] = useState(0);

const selectedPlant = plants[selectedIndex];
const previousIndex = useRef(0);

const direction =
  selectedIndex > previousIndex.current ? 1 : -1;

useEffect(() => {
  previousIndex.current = selectedIndex;
}, [selectedIndex]);

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <TopBar
        className="
          sticky
          top-0
          z-50
          w-full
          bg-background/90
          px-16
          backdrop-blur-md
          border-b
          border-black/5
        "
      />

      {/* Page Content */}
      <main className="flex flex-col items-center">
        <HeroSection decoration={<AnimatedBranch/>}/>
         <motion.section
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <div  className="relative flex flex-col items-center justify-center">
            <PlantInfoCard
              plant={selectedPlant}
              direction={direction}
              onAddToDesk={() => console.log(selectedPlant.name)}
            />
            <PlantSelector
              plants={plants}
              selectedPlant={selectedPlant}
              onSelect={(plant) => {
                const index = plants.findIndex((p) => p.id === plant.id);
                setSelectedIndex(index);
              }}
              className="absolute -bottom-[44px]"
            />
          </div>
        </motion.section>

        <RecommendationsSection
          plants={recommendations}
          onViewDetails={(plant) => console.log(plant)}
          className="mt-[195px]"
        />

        <RewardsSection className="mx-16 my-[156px]" />

        <CareGuideSection
          seasons={seasons}
          className="mx-16"
        />

        <NewsletterSection
          className="mt-[156px] mb-[73px] px-16"
          title="Find the plant that grows with you."
          description="Join 50,000+ urban dwellers who have rediscovered the joy of quiet growth. Delivered with care, straight to your door."
          onSubmit={(email) => console.log(email)}
        />
        <Footer/>
      </main>
    </div>
  );
}

export default App;