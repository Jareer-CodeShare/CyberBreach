'use client';

import React, { useState, useEffect } from 'react';
import TextType from '@/components/TextType';
import { motion } from 'framer-motion';
import { Pixelify_Sans } from 'next/font/google';
import { useRouter } from 'next/navigation';
import LetterGlitch from '@/components/LetterGlitch';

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
      router.push('/cryptogram');
    }
  }, [scene, router]);

  return (
    <div className="relative min-h-screen w-full bg-black text-green-300 flex items-center justify-center">
      <LetterGlitch
        glitchSpeed={50}
        glitchColors={['#2b4539', '#61dca3', '#61b3dc']}
        centerVignette={true}
        outerVignette={false}
        smooth={true}
      />
      {scene === 'intro' && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center max-w-3xl px-4 z-20"
        >
          <TextType 
            text={[
              "Your digital fortress is weak...",
              "A puzzle awaits you in the archives.",
              "Find the hidden letters and reveal the secrets of the 'Cyber Breach'.",
              "Be careful: 5 mistakes will trigger failure."
            ]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            textColors={['#00FF00', '#00CC00', '#009900']}
            cursorCharacter="█"
            className={PixelifySans.className + " text-5xl text-green-600 font-semibold"}
          />
        </motion.div>
      )}
    </div>
  );
};

export default CinematicIntro;
