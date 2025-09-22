"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Dither from "@/components/Dither";
import TargetCursor from "@/components/TargetCursor";
import { useRouter } from "next/navigation";

const questions = [
  {
    q: "A program opens a file in append mode. What happens if the program writes new data?",
    options: [
      "The new data replaces the first line of the file.",
      "The new data replaces the last line of the file.",
      "The new data is added to the end of the file without altering existing content.",
      "The new data is written at the beginning of the file, shifting old data forward.",
    ],
    answer: 2,
  },
  {
    q: "Which logic circuit produces the same output as an XOR gate?",
    options: [
      "(A AND NOT B) OR (NOT A AND B)",
      "(A AND B) OR (NOT A AND NOT B)",
      "(A OR B) AND (NOT A OR NOT B)",
      "(A NAND B) AND (A OR B)",
    ],
    answer: 0,
  },
  {
    q: "A relational database has a table of Orders linked to a table of Customers using a CustomerID field. Which statement is correct?",
    options: [
      "CustomerID must be a foreign key in both tables.",
      "CustomerID is a primary key in Customers and a foreign key in Orders.",
      "CustomerID is always a composite key in both tables.",
      "CustomerID is a foreign key in Customers and a primary key in Orders.",
    ],
    answer: 1,
  },
  {
    q: "An organisation reports that sensitive emails are being intercepted and modified before reaching their recipients. Which factor would make it most difficult to detect a man-in-the-middle attack of this kind?",
    options: [
      "The attacker uses strong encryption to secure the altered messages.",
      "The attacker forwards emails immediately after modification, maintaining normal delivery speed.",
      "The attacker gains access by guessing weak passwords of employees.",
      "The attacker replaces the company’s DNS server entries with malicious ones.",
    ],
    answer: 1,
  },
  {
    q: "A company stores sensitive customer data. They use encryption, usernames, and passwords. However, attackers still manage to gain access to some accounts. Which additional measure would MOST effectively improve security?",
    options: [
      "Installing a faster internet connection to reduce delays.",
      "Introducing two-factor authentication for logins.",
      "Allowing users to pick any password they prefer, without restrictions.",
      "Switching all staff computers to dynamic IP addresses.",
    ],
    answer: 1,
  },
];

export default function Quiz() {
  const router = useRouter();

  // states
  const [current, setCurrent] = useState<number>(0);
  const [selected, setSelected] = useState<number | null>(null);
  // initialize an array sized to questions so we can set answers synchronously
  const [selections, setSelections] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );

  const handleNext = () => {
    // update a local copy of selections (keeps deterministic final result)
    const updatedSelections = [...selections];
    updatedSelections[current] = selected;
    setSelections(updatedSelections);

    // if not the last question, move forward
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
      return;
    }

    // last question -> compute 5-letter code and navigate to /files
    // Map 0->A, 1->B, 2->C, 3->D. If any answer is null, default to 'A'.
    const resultCode = updatedSelections
      .map((sel) => (sel !== null && sel !== undefined ? String.fromCharCode(65 + sel) : "A"))
      .join("")
      .slice(0, 5); // ensure 5 chars

    // corporate-grade redirect to files with code param
    router.push(`/files?code=${encodeURIComponent(resultCode)}`);
  };

  return (
    <div className="h-[100vh] bg-black relative overflow-hidden">
      <TargetCursor />
      <Dither
        waveColor={[0, 0.5, 0]}
        disableAnimation={false}
        enableMouseInteraction={true}
        mouseRadius={0.3}
        colorNum={4}
        waveAmplitude={0.3}
        waveFrequency={3}
        waveSpeed={0.05}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
        {/* Tracker of chosen options */}
        <div className="mb-8 p-4 rounded-xl backdrop-blur-md bg-black/5 border border-neon-green/40 w-full max-w-4xl">
          <h3 className="text-neon-green font-bold mb-2">Your Choices:</h3>
          <div className="flex flex-wrap gap-4 text-neon-green text-sm">
            {questions.map((q, idx) => (
              <div key={idx}>
                Q{idx + 1}:{" "}
                {selections[idx] !== null ? (
                  <span>{String.fromCharCode(65 + (selections[idx] as number))}</span>
                ) : (
                  <span className="text-gray-600">Not answered</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="backdrop-blur-lg bg-black/5 rounded-2xl shadow-xl p-8 border border-neon-green/50 w-full max-w-4xl"
          >
            <h2 className="text-2xl font-semibold text-neon-green mb-6">
              Q{current + 1}. {questions[current].q}
            </h2>

            <div className="space-y-4">
              {questions[current].options.map((opt, i) => (
                <motion.button
                  key={i}
                  onClick={() => setSelected(i)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className={`w-full cursor-target text-left px-4 py-3 rounded-xl transition-colors backdrop-blur-md bg-black/40 text-neon-green hover:bg-black/60 border border-neon-green/30 ${
                    selected === i ? "ring-2 ring-neon-green" : ""
                  }`}
                >
                  {String.fromCharCode(65 + i)}. {opt}
                </motion.button>
              ))}
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={handleNext}
                disabled={selected === null}
                className="px-6 py-2 rounded-xl bg-neon-green text-black font-bold hover:bg-green-400 disabled:opacity-50"
              >
                {current + 1 === questions.length ? "Finish" : "Next"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .text-neon-green {
          color: #39ff14;
        }
        .bg-neon-green {
          background-color: #39ff14;
        }
        .border-neon-green {
          border-color: #39ff14;
        }
        .ring-neon-green {
          --tw-ring-color: #39ff14;
        }
      `}</style>
    </div>
  );
}
