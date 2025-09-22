'use client';

import React, { useState, useEffect } from 'react';
import TextType from '@/components/TextType';
import { motion } from 'framer-motion';
import { Pixelify_Sans } from 'next/font/google';
import { useRouter } from 'next/navigation';
import Dither from '@/components/Dither';

const PixelifySans = Pixelify_Sans({ subsets: ['latin'], weight: ['400', '700'] });

const CinematicIntro: React.FC = () => {
  const [scene, setScene] = useState<'intro' | 'playing'>('intro');
  const router = useRouter();

  // Calculate total duration of typing
  useEffect(() => {
    if (scene === 'intro') {
      const lines = [
        "Your digital fortress is weak...",
        "A puzzle awaits you in the archives.",
        "Find the hidden letters and reveal the secrets of the 'Cyber Breach'.",
        "Be careful: 5 mistakes will trigger failure."
      ];

      const typingSpeed = 100; // ms per character
      const pauseDuration = 3000; // ms after each line
      let totalTime = 0;

      lines.forEach(line => {
        totalTime += line.length * typingSpeed + pauseDuration;
      });

      const timer = setTimeout(() => {
        setScene('playing');
      }, totalTime);

      return () => clearTimeout(timer);
    }
  }, [scene]);

  // Trigger navigation when scene changes to 'playing'
  useEffect(() => {
    if (scene === 'playing') {
      router.push('/riddles');
    }
  }, [scene, router]);

  /* Updated return block to position Dither as background and text on top */
  return (
    <div className="relative h-[100vh] w-full bg-black text-green-300">
      <div className="absolute inset-0 z-0">
        <Dither
          waveColor={[0, 0.4, 0]}
          disableAnimation={false}
          enableMouseInteraction={true}
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
      </div>
      <div className="relative h-full w-full flex items-center justify-center z-10">
        {scene === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center max-w-3xl px-4"
          >
            <TextType 
              text={[
                "Every ghost has a name.",
                "This is your chance to learn mine.",
                 "Seven questions. Seven letters. ",
                 "Once you have the sequence, send it to the Cyber Club. ",
                 "Let them know who's been living in their machine."
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              textColors={['#00FF00']}
              cursorCharacter="█"
              className={PixelifySans.className + " text-5xl text-green-600 font-semibold"}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CinematicIntro;
