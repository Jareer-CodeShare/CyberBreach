'use client';

import React, { useEffect, useState, useRef } from 'react';
import LetterGlitch from '@/components/LetterGlitch';
import { motion } from 'framer-motion';
import TargetCursor from '@/components/TargetCursor';
import ElectricBorder from '@/components/ElectricBorder';
import PixelBlast from '@/components/PixelBlast';
import TextType from '@/components/TextType';
import { useRouter } from 'next/navigation';

const ORIGINAL_TEXT = `Your security is a joke. The proof is in the archived files of the 'Cyber Breach'`;

const maxMistakes = 5;

const CryptogramPremium: React.FC = () => {
  const router = useRouter();
  const [letters, setLetters] = useState<string[]>([]);
  const [uniqueLetters, setUniqueLetters] = useState<string[]>([]);
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState<number>(0);
  const [status, setStatus] = useState<'playing' | 'win' | 'lose'>('playing');
  const [fieldIndices, setFieldIndices] = useState<Record<string, number[]>>({});
  const [fieldNumbering, setFieldNumbering] = useState<Record<number, number>>({});
  const [nextFieldNumber, setNextFieldNumber] = useState<number>(1);
  const [inputValues, setInputValues] = useState<Record<number, string>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Refs for all inputs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const arr = ORIGINAL_TEXT.split('');
    setLetters(arr);

    const uniq = Array.from(new Set(
      arr.map(c => c.toUpperCase()).filter(c => /[A-Z]/.test(c))
    ));
    setUniqueLetters(uniq);

    const indices: Record<string, number[]> = {};
    arr.forEach((c, i) => {
      const up = c.toUpperCase();
      if (/[A-Z]/.test(up)) {
        if (!indices[up]) indices[up] = [];
        indices[up].push(i);
      }
    });
    setFieldIndices(indices);
  }, []);

  const handleInput = (idx: number, val: string) => {
    if (status !== 'playing') return;
    const letter = letters[idx].toUpperCase();
    const guess = val.toUpperCase();
    if (!/[A-Z]/.test(guess)) return;

    if (letter === guess) {
      if (!guessedLetters.has(letter)) {
        setGuessedLetters(prev => new Set(prev).add(letter));

        const positions = fieldIndices[letter] || [];
        setFieldNumbering(prev => {
          const newNums = { ...prev };
          positions.forEach(pos => {
            newNums[pos] = nextFieldNumber;
          });
          return newNums;
        });
        setNextFieldNumber(n => n + 1);

        // auto-fill all instances
        setInputValues(prev => {
          const newVals = { ...prev };
          positions.forEach(pos => {
            newVals[pos] = letter;
          });
          return newVals;
        });

        // Move focus to next unguessed letter
        const nextIdx = letters.findIndex((ch, i) => {
          const up = ch.toUpperCase();
          return /[A-Z]/.test(up) && !guessedLetters.has(up) && i > idx;
        });
        if (nextIdx !== -1 && inputRefs.current[nextIdx]) {
          inputRefs.current[nextIdx]?.focus();
        }

        // check win
        if (guessedLetters.size + 1 === uniqueLetters.length) {
          setStatus('win');
        }
      }
    } else {
      setMistakes(m => {
        const nm = m + 1;
        if (nm >= maxMistakes) setStatus('lose');
        return nm;
      });
    }
  };

  const renderText = () =>
    letters.map((ch, idx) => {
      if (ch === ' ') {
        return <span key={idx} className="inline-block w-4"></span>;
      }

      const up = ch.toUpperCase();

      if (guessedLetters.has(up)) {
        return (
          <span key={idx} className="inline-block mx-1 relative">
            <div className="bg-black bg-opacity-70 backdrop-blur-md rounded-lg px-3 py-2 text-green-300 font-bold text-lg">
              {up}
            </div>
            {fieldNumbering[idx] && (
              <sup className="absolute -top-3 left-1 text-xs text-yellow-300">
                {fieldNumbering[idx]}
              </sup>
            )}
          </span>
        );
      } else {
        return (
          <span key={idx} className="inline-block mx-1 relative">
            <TargetCursor spinDuration={2} hideDefaultCursor={true} style={{ fill: '#ffffff' }} />
            <ElectricBorder active={activeIndex === idx} thickness={2}>
              <input
                ref={el => { inputRefs.current[idx] = el; }}
                maxLength={1}
                value={inputValues[idx] || ''}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                onChange={e => {
                  const val = e.target.value.toUpperCase();
                  setInputValues(prev => ({ ...prev, [idx]: val }));
                  handleInput(idx, val);
                }}
                className="w-10 h-12 text-center bg-black bg-opacity-70 backdrop-blur-md rounded-lg border border-green-500 focus:outline-none text-green-300 text-lg font-bold"
              />
            </ElectricBorder>
          </span>
        );
      }
    });

  useEffect(() => {
    if (status === 'win') {
      router.push('/quiz_intro');
    }
  }, [status, router]);

  return (
    <div className="relative min-h-screen bg-black text-green-300 flex flex-col items-center justify-start">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <PixelBlast
          variant="circle"
          pixelSize={6}
          color="#0FFF50"
          patternScale={3}
          patternDensity={1.2}
          pixelSizeJitter={0.5}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          speed={0.6}
          edgeFade={0.25}
          transparent
        />
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

      {/* Game UI */}
      <div className="relative z-20 mt-12 flex flex-col items-center text-center max-w-6xl px-4">
        {status === 'playing' && (
          <p className="mb-6 text-xl font-bold">
            Mistakes: {mistakes} / {maxMistakes}
          </p>
        )}

        {status === 'playing' && (
          <div className="flex flex-wrap justify-center gap-3">
            {renderText()}
          </div>
        )}

        {status === 'lose' && (
          <motion.div
            className="justify-center items-center flex mt-40 inset-0   text-red-500 text-3xl font-mono bg-black bg-opacity-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div>
              <p>GAME OVER — TOO MANY MISTAKES</p>
              <p className="mt-4">Answer was:</p>
              <p className="mt-2 whitespace-pre-line">{ORIGINAL_TEXT}</p>
            </div>
          </motion.div>
        )}

        {status === 'win' && (
          <motion.div
            className="inset-0 mt-40 text-white text-2xl font-pixelify p-8 bg-black bg-opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <TextType 
                text={[ORIGINAL_TEXT]}
                typingSpeed={75}
                pauseDuration={1500}
                textColors={['#fff']}
                showCursor={true}
                className="inline-block"
                cursorCharacter="|"
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CryptogramPremium;
