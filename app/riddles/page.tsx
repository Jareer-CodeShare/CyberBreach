"use client";

import React, { JSX, useState } from "react";
import Dither from "@/components/Dither";
import TextType from "@/components/TextType";
import { Pixelify_Sans } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";

const PixelifySans = Pixelify_Sans({ subsets: ["latin"], weight: ["400", "700"] });

const riddles = [
  {
    text: `I lurk within your inbox stream,
  promising riches, schemes that gleam.
  My subject line screams, "Click me fast!"
  but trust me once and your luck won’t last.
  Too many fall for my deceit,
  their private data I will eat.
  What am I?`,
    answer: "Spam",
  },
  {
    text: `My name begins with A, a barrier you must keep,
  letters and numbers guard you while you sleep.
  Without me, your castle has no wall,
  with me, intruders may still fall.
  Forget me once, disaster you’ll see,
  I hold the key to your identity.
  What am I?`,
    answer: "Authentication",
  },
  {
    text: `I carry whispers through tangled wires,
  from humble homes to vast empires.
  Through copper veins or beams of light,
  I move your secrets day and night.
  Track my path and you may find,
  the footprints left by a crooked mind.
  What am I?`,
    answer: "Network",
  },
  {
    text: `Locked away, the message hides,
  behind the mask where truth resides.
  To see the code, to read the sign,
  you peel away each hidden line.
  With patience sharp and method true,
  I make the garbled clear to you.
  What am I?`,
    answer: "Decoding",
  },
  {
    text: `I cloak your words in twisted form,
  to shield them safe from data storms.
  Without the key, they’re just a mess,
  but with it, meaning coalesces.
  Guarding secrets, strong and tight,
  I am the shadow that hides the light.
  What am I?`,
    answer: "Encryption",
  },
  {
    text: `Every click and site you view,
  every trail belongs to you.
  Investigators love my clues,
  to find the hacker and accuse.
  I never lie, I keep the scene,
  a hidden record of where you’ve been.
  What am I?`,
    answer: "Evidence",
  },
  {
    text: `I am a test both sly and deep,
  with tricks and riddles hard to keep.
  A game of thought, a code to break,
  a clever mind the prize will take.
  Solve me right, the truth you’ll see,
  for only then you’ll set things free.
  What am I?`,
    answer: "Puzzle",
  },
];

export default function Page(): JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [guesses, setGuesses] = useState<string[]>(Array(riddles.length).fill(""));
  const [showResult, setShowResult] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newGuesses = [...guesses];
    newGuesses[currentIndex] = e.target.value;
    setGuesses(newGuesses);
  };

  const handleNext = () => {
    if (currentIndex < riddles.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const firstLetters = guesses.map((g) => g.trim()[0]?.toUpperCase() || "_").join("");

  return (
    <div className="relative h-[100vh] w-full bg-black text-green-300 overflow-hidden">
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
        <div className="backdrop-blur-lg bg-black/5 rounded-2xl shadow-xl p-8 border border-green-500/50 w-full max-w-4xl h-[600px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="w-full flex flex-col items-center"
              >
                <TextType
                  text={[riddles[currentIndex].text]}
                  typingSpeed={40}
                  pauseDuration={1000}
                  showCursor={true}
                  textColors={["#00FF00"]}
                  cursorCharacter="█"
                  className={
                    PixelifySans.className +
                    " text-xl md:text-3xl text-green-600 font-semibold text-center"
                  }
                />

                <input
                  type="text"
                  value={guesses[currentIndex]}
                  onChange={handleInputChange}
                  placeholder="Type your answer..."
                  className="mt-6 w-3/4 px-4 py-2 text-lg text-green-300 bg-black/50 border border-green-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-green-700"
                />

                <button
                  onClick={handleNext}
                  className="mt-6 px-6 py-2 rounded-xl border border-green-500 text-green-400 hover:bg-green-500/10 transition"
                >
                  {currentIndex < riddles.length - 1 ? "Next Riddle →" : "Finish"}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="w-full text-center"
              >
                <h2 className={PixelifySans.className + " text-4xl text-green-400 font-bold"}>
                  Your Hidden Word:
                </h2>
                <p className="mt-6 text-6xl tracking-widest text-green-300 font-mono">
                  {firstLetters}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
