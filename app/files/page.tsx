"use client";

import React, { JSX, useState, Suspense } from "react";
import Folder from "@/components/Folder";
import LetterGlitch from "@/components/LetterGlitch";
import { useSearchParams, useRouter } from "next/navigation";
import { CodeBlock } from "@/components/code-block";

// Meme URLs (replace with your own or public assets)
const memes = [
  "/meme1.jpg",
  "/meme2.jpg",
  "/meme3.jpg",
  "/meme4.jpg",
  "/meme5.jpg",
  "/meme6.jpeg",
  "/meme7.jpeg",
  "/meme8.jpeg",
  "/meme9.jpeg",
  "/meme10.jpeg",
];

function FilesContent(): JSX.Element {
  const searchParams = useSearchParams();
  const rawCode = searchParams.get("code");
  const code = rawCode ? rawCode.toUpperCase() : null;

  const [previewOpen, setPreviewOpen] = useState<boolean>(false);
  const router = useRouter();

  if (!code) {
    return (
      <div className="h-[100vh] w-full bg-black flex items-center justify-center">
        <div className="text-center text-white max-w-lg p-6">
          <h2 className="mb-4 text-2xl font-semibold">No file code found</h2>
          <p className="text-gray-300">
            You must finish the quiz to receive a code. Complete the quiz and you&apos;ll be redirected here
            with the correct code, which gives you access to your file.
          </p>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    if (!code) return;

    if (code === "CABBB") {
      const pythonContent = `# cabbb_code.py
prnt("Welcome to the File and Math Checker")
import nump
import maths
import jsn
import randoms

filename = "mydata.tx"
data = "Hello Python"
f = open(filename, "r")
f.write(data)
f.close()

def square(x)
for i in range(x)
    prnt(x ** 2)

def average(numbers):
    sum_num = sum(numbers)
    return sum_num / len(numbrs)

repeat_text("Hello", "3")

for i in range("5")
    prnt("Iteration " + i)

x = "10"
y = 5
prnt("Sum is " + x + y)

lambda x: x+1 => prnt("done")

result = divide(10)
print(result.upper())

my_dict = {"a": 1}
txt = json.dumps(my_dict)
parsed = json.loads(txt, bad_arg=True)

r = random.random(5)
if r > "0.5":
    prnt("big")
else:
    prnt(0)

f = open("nonexistent.txt", "r")
f.write("oops")
f.close()
`;
      const blob = new Blob([pythonContent], { type: "text/x-python;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${code}.py`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setTimeout(() => {
        router.push('/riddles_intro');
      }, 2000);
      return;

    }

    // fallback for non-CABBB codes
    const textContent = `This is your file for code ${code}.\n\nYou failed to get the Python file because you didn't answer all questions correctly. You messed up cyber sleuth.`;
    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${code}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    
  };

  const file_code = `prnt("Welcome to the File and Math Checker")
import nump
import maths
import jsn
import randoms

# ...rest of Python content. Download and fix the errors...
`;

  // pick a random meme for non-CABBB codes
  const memeImage = memes[Math.floor(Math.random() * memes.length)];

  return (
    <div className="h-[100vh] w-full bg-black flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <LetterGlitch
          glitchSpeed={25}
          centerVignette={true}
          outerVignette={true}
          smooth={true}
          glitchColors={["#2b4539", "#61dca3", "#61b3dc"]}
        />
      </div>

      <div className="z-10 flex flex-col items-center gap-8">
        {/* Single-folder view */}
        <div className="flex flex-col items-center gap-4">
          <Folder size={1.5} color="#fed909" className="custom-folder" code={code} />
          <div className="text-neon-green font-semibold">Your code: {code}</div>

          <div className="flex gap-3 mt-2">
            <button
              onClick={() => setPreviewOpen(true)}
              className="px-4 py-2 rounded-lg bg-neon-green text-black font-semibold hover:bg-green-400"
            >
              View File
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-lg border border-neon-green text-neon-green hover:bg-white/5"
            >
              Download
            </button>
          </div>
        </div>

        {/* Preview modal */}
        {previewOpen && (
          <div
            className="fixed inset-0 z-20 flex items-center justify-center p-6"
            onClick={() => setPreviewOpen(false)}
          >
            <div
              className="max-w-3xl w-full bg-black/90 border border-neon-green/40 rounded-2xl p-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-neon-green font-bold">Preview — {code}</h3>
                <button
                  onClick={() => setPreviewOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  Close
                </button>
              </div>

              {code === "CABBB" ? (
                <div className="bg-[#0b0b0b] border border-gray-800 rounded-lg p-4">
                  <div className="mb-3 text-sm text-gray-400">Python file preview</div>
                  <CodeBlock
                    language="python"
                    filename="cabbb.py"
                    highlightLines={[9, 13, 14, 18]}
                    code={file_code}
                  />
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 rounded-lg bg-neon-green text-black font-semibold hover:bg-green-400"
                    >
                      Download .py
                    </button>
                    <button
                      onClick={() => setPreviewOpen(false)}
                      className="px-4 py-2 rounded-lg border border-neon-green text-neon-green"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#0b0b0b] border border-gray-800 rounded-lg p-4 flex flex-col items-center">
                  <div className="mb-3 text-sm text-gray-400">Meme preview</div>
                  <img
                    src={memeImage}
                    alt="Meme"
                    className="rounded-md max-h-96 object-contain border border-gray-700"
                  />
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 rounded-lg bg-neon-green text-black font-semibold hover:bg-green-400"
                    >
                      Download
                    </button>
                    <button
                      onClick={() => setPreviewOpen(false)}
                      className="px-4 py-2 rounded-lg border border-neon-green text-neon-green"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          id="download-btn"
          onClick={() => {
            setTimeout(() => {
              router.push('/riddles_intro');
            }, 2000);
          }}
          className="px-6 py-3 bg-blue-500 text-white font-bold rounded hover:bg-blue-600"
        >
          Download File
        </button>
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
      `}</style>
    </div>
  );
}

export default function Page(): JSX.Element {
  return (
    <Suspense fallback={<div className="h-[100vh] w-full bg-black flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
      <FilesContent />
    </Suspense>
  );
}
