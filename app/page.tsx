"use client";

import FloatingItems from "@/components/FloatingItems";
import clsx from "clsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Noto_Serif_Gujarati } from "next/font/google";
import Image from "next/image";
import { JSX, useState } from "react";

const geistMono = Noto_Serif_Gujarati({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type Person = "Feneel" | "Dharmi";

type SectionKey =
  | "inviation"
  | "haldi"
  | "mehendi"
  | "santak"
  | "sangeet"
  | "baraat"
  | "hastmilap";

const ORDER: Record<Person, SectionKey[]> = {
  Feneel: ["inviation", "haldi", "mehendi", "santak", "sangeet", "baraat"],
  Dharmi: ["inviation", "haldi", "mehendi", "santak", "sangeet", "hastmilap"],
};

const SECTIONS: Record<
  Person,
  Record<
    SectionKey,
    {
      title: string;
      content?: React.ReactNode;
    }
  >
> = {
  Feneel: {
    inviation: {
      title: "Invitation",
      content: (
        <div className=" text-center text-blue-900 font-pixel p-8 rounded-2xl text-sm flex flex-col gap-4">
          <div className="">
            <p>Smt. Manishaben Ashokbhai Patel</p>
            <p className="mt-1">
              Requests the honour of your gracious presence at the
            </p>
            <p>Wedding celebration of her beloved son</p>
          </div>

          <h2 className="text-3xl font-bold text-blue-700 mt-3">Feneel</h2>
          <div className="">
            <p className="mt-1">
              S/o Shri Ashokbhai Bhulabhai Patel
              <br />& Smt. Manishaben Ashokbhai Patel
            </p>
          </div>
          <p className="text-pink-600 text-xl my-2">💖 with 💖</p>

          <h2 className="text-3xl font-bold text-blue-700">Dharmi</h2>
          <div className="">
            <p>
              D/o Shri Bharatbhai Hirabhai Patel
              <br />& Smt. Anjanaben Bharatbhai Patel
            </p>
          </div>
        </div>
      ),
    },
    haldi: {
      title: "Haldi",
      content: (
        <div className="">
          <div className="text-7xl absolute -top-10 left-1/2 -translate-x-1/2 flex items-center justify-center flex-col">
            <h2>26</h2>
            <p className="text-xl">November</p>
          </div>

          <div className="flex flex-col gap-4">
            <InfoChip label="Event" value="Haldi Ceremony" />
            <InfoChip label="Date" value="26 November 2025, Wednesday" />
            <InfoChip label="Time" value="8:00 AM onwards" />
            <InfoChip label="Venue" value="At Residence" />
          </div>
        </div>
      ),
    },
    mehendi: {
      title: "Mehendi",
    },
    santak: {
      title: "Santak",
    },
    sangeet: {
      title: "Sangeet",
    },
    baraat: {
      title: "Baraat",
    },
    hastmilap: {
      title: "",
    }, // unused placeholder
  },
  Dharmi: {
    inviation: {
      title: "Invitation",
      content: (
        <div className=" text-center text-blue-900 font-pixel p-8 rounded-2xl text-sm flex flex-col gap-4">
          <div className="">
            <p>Smt. Anjanaben Bharatbhai Patel</p>
            <p className="mt-1">
              Requests the honour of your gracious presence at the
            </p>
            <p>Wedding celebration of her beloved son</p>
          </div>

          <h2 className="text-3xl font-bold text-blue-700">Dharmi</h2>
          <div className="">
            <p>
              D/o Shri Bharatbhai Hirabhai Patel
              <br />& Smt. Anjanaben Bharatbhai Patel
            </p>
          </div>
          <p className="text-pink-600 text-xl my-2">💖 with 💖</p>
          <h2 className="text-3xl font-bold text-blue-700 mt-3">Feneel</h2>
          <div className="">
            <p className="mt-1">
              S/o Shri Ashokbhai Bhulabhai Patel
              <br />& Smt. Manishaben Ashokbhai Patel
            </p>
          </div>
        </div>
      ),
    },
    haldi: {
      title: "Haldi",
      content: (
        <div className="w-full px-8">
          <div className="text-7xl absolute -top-10 left-1/2 -translate-x-1/2 flex items-center justify-center flex-col">
            <h2>26</h2>
            <p className="text-xl">November</p>
          </div>

          <div className="flex flex-col gap-4 w-full">
            <InfoChip label="Event" value="Haldi Ceremony" />
            <InfoChip label="Date" value="26 November 2025, Wednesday" />
            <InfoChip label="Time" value="8:00 AM onwards" />
            <InfoChip label="Venue" value="At Residence" />
          </div>
        </div>
      ),
    },
    mehendi: {
      title: "Mehendi",
    },
    santak: {
      title: "Santak",
    },
    sangeet: {
      title: "Sangeet",
    },
    hastmilap: {
      title: "Hastmilap",
    },
    baraat: {
      title: "",
    }, // unused placeholder
  },
};
export default function Home() {
  const [person, setPerson] = useState<Person | null>(null);
  const [index, setIndex] = useState(0);
  const [isSailing, setIsSailing] = useState(false);

  const order = person ? ORDER[person] : [];
  const activeKey = order[index];
  const activeData = person ? SECTIONS[person][activeKey] : null;

  const next = () => setIndex((i) => Math.min(i + 1, order.length - 1));
  const prev = () => {
    setIndex((i) => Math.max(i - 1, 0));
    if (index === 0) {
      setPerson(null);
    }
  };
  const reset = () => {
    setPerson(null);
    setIndex(0);
  };

  const sailToHaldi = () => {
    if (isSailing) return;
    setIsSailing(true);
    setTimeout(() => {
      setIsSailing(false);
      next(); // <-- move to the next section
    }, 1200); // must match sprint/pan duration
  };

  return (
    <>
      {!person && (
        <div className="bg-linear-to-br relative from-blue-500 via-purple-500 to-pink-500 h-screen flex flex-col gap-8 items-center justify-center text-white text-4xl font-bold text-[24px]">
          {/* 🌸 Floating background decorations (responsive density) */}
          <FloatingItems />

          <div className="relative size-28 ml-4 select-none z-10">
            <Image
              src={"/Ganpatiji.png"}
              alt="Ganpati Ji"
              fill
              draggable="false"></Image>
          </div>
          <h3 className={`${geistMono.className} select-none`}>
            શ્રી ગણેશાય નમઃ
          </h3>
          <h3 className="animate-spin [animation-duration:3s] -my-4">✨</h3>
          <div className="relative w-80 aspect-1563/753 ml-4 animate-float-real">
            <Image
              className="object-contain select-none"
              src={"/WhiteLogo2.png"}
              alt="Logo"
              fill></Image>
          </div>

          <div className="flex items-center gap-20">
            <div
              className="flex flex-col items-center group cursor-pointer"
              onClick={() => setPerson("Feneel")}>
              <div className="bg-white/80 size-48 p-4 rounded-2xl relative overflow-hidden">
                <Image
                  src={"/Guy.png"}
                  alt="Guy"
                  width={800}
                  height={800}
                  className="object-contain select-none w-[400px] h-[200px] group-hover:scale-110 transition-transform duration-300 ease-in-out"></Image>
              </div>
              <h3 className="bg-white rounded-2xl text-black p-2 px-8 text-lg w-32 flex items-center justify-center -mt-8 z-10 select-none">
                Feneel
              </h3>
            </div>
            <div
              className="flex flex-col items-center  group cursor-pointer "
              onClick={() => setPerson("Dharmi")}>
              <div className="bg-white/80 size-48 p-4 rounded-2xl relative overflow-hidden">
                <Image
                  src={"/Girl.png"}
                  alt="Guy"
                  width={800}
                  height={800}
                  className="object-contain w-[400px] h-[200px] group-hover:scale-110 transition-transform duration-300 ease-in-out   select-none "></Image>
              </div>
              <h3 className="bg-white rounded-2xl text-black p-2 px-8 text-lg w-32 flex items-center justify-center -mt-8 z-10 select-none">
                Dharmi
              </h3>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <h3 className="text-3xl select-none">#FeneelNiDharmi</h3>

            <h3 className="text-[20px] select-none">
              29th and 30th November 2025.
            </h3>
          </div>
        </div>
      )}

      {/* --- EVENT SECTIONS --- */}
      {person && activeData?.title === "Invitation" && (
        <div className={`relative h-screen w-screen overflow-hidden  `}>
          {/* Sky */}
          <div className="absolute inset-0 bg-linear-to-b from-emerald-200 via-emerald-200/80 to-sky-300" />

          {/* Grass band */}
          <div className="absolute bottom-3 left-0 right-0 h-6">
            {/* grass blades (repeat-x) */}
            <div
              className="h-full w-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg,#2e7d32 0 8px,#388e3c 8px 16px)",
              }}
            />
            {/* turf edge */}
            <div className="shoreline absolute -top-1 left-0 right-0 h-1 bg-emerald-700/80" />
          </div>

          {/* water */}
          <div className="absolute bottom-16 left-0 right-0 h-28 bg-sky-600/90 water-tiles" />

          {/* Soil */}
          <div
            className="absolute bottom-0 left-0 right-0 h-4"
            style={{
              background:
                "repeating-linear-gradient(90deg,#6d4c41 0 12px,#5d4037 12px 24px)",
            }}
          />

          {/* Content */}

          <div
            className={`absolute inset-0 z-10 ${
              isSailing ? "animate-pan-left" : ""
            }`}>
            <div className={`absolute inset-0 overflow-hidden z-20`}>
              <div
                className="cloud absolute top-20 left-80 h-[70px] w-40"
                style={{
                  ["--dur" as any]: "65s",
                }}
              />
              <div
                className="cloud absolute top-64 left-[500px] h-[90px] w-[220px]"
                style={{
                  ["--dur" as any]: "55s",
                }}
              />
              <div
                className="cloud absolute top-32 right-[500px] h-[60px] w-[120px]"
                style={{
                  ["--dur" as any]: "55s",
                }}
              />
            </div>

            {/* content */}
            <div className="z-50 absolute inset-0 flex items-center justify-center bottom-40">
              <div className="bg-white/30 md:w-1/4 h-[400px] rounded-xl backdrop-blur-sm flex items-center justify-center">
                {activeData.content}
              </div>
            </div>

            {/* Trees */}
            <Tree x="8%" />
            <Tree x="16%" />
            <Tree x="86%" />

            {/* GUY */}
            <div
              className={`absolute bottom-56 left-[35%] sm:left-[44%] size-24 z-20
                 ${isSailing ? "animate-sprintX" : ""}`}>
              <div className={isSailing ? "animate-runY" : ""}>
                <Image
                  src="/Guy.png"
                  alt="Guy"
                  width={400}
                  height={400}
                  draggable={false}
                  className="pixel drop-shadow-[0_2px_0_rgba(0,0,0,0.6)] select-none"
                />
              </div>
            </div>

            {/* GIRL (slight delay for charm) */}
            <div
              className={`absolute bottom-56 left-[47%] size-24 z-20
                 ${isSailing ? "animate-sprintX" : ""}`}>
              <div className={isSailing ? "animate-runY" : ""}>
                <Image
                  src="/Girl.png"
                  alt="Girl"
                  width={400}
                  height={400}
                  draggable={false}
                  className="pixel drop-shadow-[0_2px_0_rgba(0,0,0,0.6)] select-none"
                />
              </div>
            </div>

            {/* Boat (SVG) */}
            <div className="absolute bottom-40 right-[6%] bob">
              <Boat />
            </div>

            {/* Top glass info (optional placeholder) */}
            {/* <div className="absolute left-1/2 -translate-x-1/2 top-4 w-[640px] max-w-[92vw] rounded-2xl p-4 glass text-emerald-950 text-sm text-center">
        Grand S/O & D/O text…
      </div> */}
          </div>
          {/* Bottom CTA bar */}
          <div className="absolute left-4 right-4 bottom-4 flex items-center gap-4 z-50">
            <button
              onClick={() => {
                prev();
                console.log("prev clicked");
              }}
              className="h-12 w-12 rounded-xl bg-sky-700 text-white grid place-items-center shadow-lg">
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              onClick={sailToHaldi}
              disabled={isSailing}
              className="flex-1 h-14 rounded-2xl bg-linear-to-b from-sky-500 to-sky-700 text-white font-semibold shadow-[0_6px_0_#0b67b1] border border-sky-800/40 px-6
                           grid place-items-center tracking-wide">
              <span className="flex items-center gap-2">
                Sail to Goa <ArrowRight className="h-5 w-5" />
              </span>
            </button>
          </div>
        </div>
      )}

      {person && activeData?.title === "Haldi" && (
        <div
          className="relative h-screen w-screen overflow-hidden bg-linear-to-b from-[#be185d]
via-[#f472b6]
to-[#fbcfe8] text-amber-950">
          {/* Top border stripes */}
          <div className="absolute top-0 left-0 right-0 h-8"></div>

          {/* Side vines */}
          <SideVine side="left" />
          <SideVine side="right" />

          {/* Top garlands row */}
          <div className="absolute top-14 left-[2%] right-[2%]">
            {/* green rope */}
            <div className="h-2 rounded-full bg-green-700 shadow-[0_2px_0_rgba(0,0,0,.15)]" />
            {/* marigolds */}
            <div className="mt-1 flex gap-2 items-start">
              {Array.from({ length: 100 }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full bg-linear-to-br from-amber-400 to-yellow-300 border border-amber-600/70"
                />
              ))}
            </div>

            {/* hanging bells & oil drops */}
            <div className="relative h-12">
              {Array.from({ length: 12 }).map((_, i) => (
                <Bell
                  key={`b-${i}`}
                  x={`${10 + i * 7}%`}
                  delay={`${i * 0.12}s`}
                />
              ))}
              {Array.from({ length: 16 }).map((_, i) => (
                <Drop
                  key={`d-${i}`}
                  x={`${5 + i * 5.6}%`}
                  delay={`${(i % 8) * 0.35}s`}
                />
              ))}
            </div>
          </div>

          {/* content */}
          <div className="z-50 absolute inset-0 flex items-center justify-center bottom-40">
            <div className="bg-white/30 md:w-1/4 h-[400px] rounded-xl backdrop-blur-sm flex items-center justify-center">
              {activeData.content}
            </div>
          </div>

          {/* Stage block */}
          <div className="absolute inset-x-0 bottom-28 sm:bottom-24 flex justify-center">
            <StageDecor />
          </div>

          {/* Person sprite on stage */}
          <div className="absolute bottom-[142px] left-1/2 -translate-x-1/2">
            <Image
              src={person === "Feneel" ? "/Guy.png" : "/Girl.png"}
              alt="sprite"
              width={120}
              height={120}
              className="pixelate drop-shadow-[0_2px_0_rgba(0,0,0,0.4)] select-none"
              draggable={false}
            />
          </div>

          {/* Bottom floor and CTA */}
          <div className="absolute bottom-0 left-0 right-0 flex items-center gap-4 p-4 z-50">
            {/* pixel floor */}
            <div className="h-5 bg-[linear-gradient(90deg,#be185d,#be185d_12px_24px)]" />
            {/* CTA bar */}

            <div className="  h-12 w-12 rounded-2xl border flex items-center justify-center border-amber-900/40 bg-linear-to-b from-pink-400 to-pink-600 shadow-[0_6px_0_#a95512] ">
              <button
                onClick={prev}
                className=" text-white font-semibold tracking-wide">
                <ArrowLeft className="h-5 w-5" />
              </button>
            </div>
            <div className="m-3 rounded-2xl border border-amber-900/40 bg-linear-to-b from-pink-400 to-pink-600 shadow-[0_6px_0_#a95512] w-full">
              <button
                onClick={next}
                className="w-full py-3 text-white font-semibold tracking-wide">
                Fun Begins →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* pixel tree */
function Tree({ x = "10%" }: { x?: string }) {
  return (
    <div className="absolute bottom-44" style={{ left: x }}>
      <div className="mx-auto h-8 w-8 bg-green-700 rounded-xs" />
      <div className="mx-auto -mt-2 h-6 w-6 bg-green-800 rounded-xs" />
      <div className="mx-auto h-4 w-2 bg-amber-800 rounded-[1px]" />
    </div>
  );
}

/* tiny pixel-ish boat */
function Boat() {
  return (
    <svg
      width="120"
      height="90"
      viewBox="0 0 120 90"
      className="drop-shadow-[0_2px_0_rgba(0,0,0,0.6)]">
      {/* hull */}
      <path
        d="M12 64 h96 l-8 10 a6 6 0 0 1 -5 3 h-70 a6 6 0 0 1 -5-3z"
        fill="#6d3d26"
        stroke="#3b2419"
        strokeWidth="2"
      />
      {/* deck */}
      <rect
        x="32"
        y="52"
        width="36"
        height="10"
        fill="#8d563b"
        stroke="#3b2419"
        strokeWidth="2"
      />
      {/* mast */}
      <rect x="74" y="24" width="4" height="40" fill="#c9a27a" />
      {/* sail */}
      <path
        d="M76 26 L110 38 L76 52 Z"
        fill="#fffdf7"
        stroke="#e6d9c8"
        strokeWidth="2"
      />
      {/* flag */}
      <path d="M80 18 h28 l-4 10 h-24z" fill="#ff2f92" />
      <text x="83" y="26" fontSize="8" fill="#fff" fontWeight="700">
        LOVE
      </text>
      {/* sparkles */}
      <circle cx="100" cy="58" r="2" fill="#ffd54f" />
      <circle cx="96" cy="54" r="1.6" fill="#ffe082" />
    </svg>
  );
}

/* --- bits & bobs --- */

/* ====== Subcomponents ====== */

function SideVine({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      className={clsx(
        "absolute top-8 bottom-24 w-3",
        isLeft ? "left-2" : "right-2"
      )}>
      {/* stalk */}
      <div className="absolute inset-0 bg-green-800 rounded-full" />
      {/* leaves & flowers */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className={clsx(
            "absolute -translate-x-1/2",
            isLeft ? "left-1/2" : "left-1/2"
          )}
          style={{ top: `${8 + i * 6}%` }}>
          <div className="w-4 h-2 bg-green-600 rounded-l-full rotate-[-20deg]" />
          <div className="w-1 h-1 rounded-full bg-pink-400 ml-4 -mt-1" />
        </div>
      ))}
    </div>
  );
}

function Bell({ x, delay }: { x: string; delay: string }) {
  return (
    <div className="absolute top-0" style={{ left: x }}>
      <div className="w-[2px] h-6 bg-amber-800/70 mx-auto" />
      <div className="sway mt-1 grid place-items-center">
        <div
          className="size-6 rounded-full bg-gradient-to-b from-amber-200 to-amber-500 border border-amber-800/60 shadow-[0_2px_0_rgba(0,0,0,.25)]"
          style={{ animationDelay: delay }}>
          <div className="w-1 h-1 rounded-full bg-amber-900 mx-auto mt-[18px]" />
        </div>
      </div>
    </div>
  );
}

function Drop({ x, delay }: { x: string; delay: string }) {
  return (
    <div className="absolute top-2" style={{ left: x }}>
      <div className="w-0.5 h-5 bg-amber-700/50 mx-auto" />
      <div
        className="drip mt-1 mx-auto size-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(255,200,80,.9)]"
        style={{ animationDelay: delay }}
      />
    </div>
  );
}

function ScheduleCard() {
  return (
    <div className="relative w-[300px] sm:w-[360px] rounded-2xl border border-white/60 bg-white/30 backdrop-blur-md text-amber-900 shadow-[0_20px_60px_rgba(0,0,0,.2)] px-5 py-4">
      {/* corner brackets */}
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />
      {/* heading */}
      <div className="text-center">
        <div className="text-3xl font-black drop-shadow-sm">22</div>
        <div className="text-xs tracking-[0.3em] opacity-70 -mt-1">
          NOVEMBER
        </div>
      </div>
      {/* rows */}
      <div className="mt-3 space-y-2 text-[13px]">
        <Row name="Ghee Pilai" time="7:30 AM" venue="Nutmeg" />
        <Row name="Haldi" time="8:30 AM" venue="Agua Upper Deck" highlight />
        <Row name="Vinayak Pooja" time="10:30 AM" venue="Nutmeg" />
      </div>
    </div>
  );
}
function Row({
  name,
  time,
  venue,
  highlight = false,
}: {
  name: string;
  time: string;
  venue: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={clsx(
        "grid grid-cols-[1fr_auto] gap-3 px-2 py-2 rounded-xl",
        highlight ? "bg-amber-100/60" : "bg-white/30"
      )}>
      <div className="font-medium">{name}</div>
      <div className="text-right opacity-80">{time}</div>
      <div className="col-span-2 text-xs opacity-70">{venue}</div>
    </div>
  );
}
function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const common = "absolute w-6 h-6 border-white/70";
  if (pos === "tl")
    return (
      <div
        className={clsx(
          common,
          "-top-2 -left-2 border-t-2 border-l-2 rounded-tl-xl"
        )}
      />
    );
  if (pos === "tr")
    return (
      <div
        className={clsx(
          common,
          "-top-2 -right-2 border-t-2 border-r-2 rounded-tr-xl"
        )}
      />
    );
  if (pos === "bl")
    return (
      <div
        className={clsx(
          common,
          "-bottom-2 -left-2 border-b-2 border-l-2 rounded-bl-xl"
        )}
      />
    );
  return (
    <div
      className={clsx(
        common,
        "-bottom-2 -right-2 border-b-2 border-r-2 rounded-br-xl"
      )}
    />
  );
}

function StageDecor() {
  return (
    <div className="relative w-[92vw] max-w-[1100px] h-[220px]">
      {/* pillars */}
      <div className="absolute left-10 bottom-0 w-5 h-full bg-yellow-700/40" />
      <div className="absolute right-10 bottom-0 w-5 h-full bg-yellow-700/40" />

      {/* roof beams (pink/yellow stripes) */}
      <div className="absolute left-8 right-8 top-6 h-3 bg-pink-400 rounded" />
      <div className="absolute left-10 right-10 top-12 h-3 bg-pink-400 rounded" />
      <div className="absolute left-12 right-12 top-16 h-3 bg-pink-400 rounded" />

      {/* sunflower string + LEDs */}
      <div className="absolute left-16 right-16 top-[68px] h-3">
        <div className="h-1 bg-green-700 rounded-full" />
        <div className="mt-1 h-2 sunflower-string" />
        <div className="mt-1 h-0.5 led-strip twinkle" />
        {/* mini lanterns */}
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="absolute top-0"
            style={{ left: `${(i + 1) * 5}%` }}>
            <div className="w-0.5 h-6 bg-amber-800/50 mx-auto" />
            <div
              className="size-3 rounded-full bg-pink-300 border border-amber-800/50 mx-auto twinkle"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          </div>
        ))}
      </div>

      {/* deck */}
      <div className="absolute left-12 right-12 bottom-16 h-8 bg-pink-500 rounded-xl shadow-[0_6px_0_#a95512]" />
      {/* props line (kalash, leaves, bowls) */}
      <PropsRow />

      {/* steps */}
      <div className="absolute left-16 right-16 bottom-10 h-4 bg-pink-600 rounded-xl" />
      <div className="absolute left-24 right-24 bottom-6 h-4 bg-pink-600 rounded-xl" />
      <div className="absolute left-32 right-32 bottom-2 h-4 bg-pink-600 rounded-xl" />
    </div>
  );
}

function PropsRow() {
  return (
    <div className="absolute left-20 right-20 bottom-20 h-10 grid grid-cols-9 items-end">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="mx-auto">
          {/* alternate items */}
          {i % 3 === 0 ? (
            <Kalash />
          ) : i % 3 === 1 ? (
            <LeafPlate />
          ) : (
            <HaldiBowl />
          )}
        </div>
      ))}
    </div>
  );
}

/* tiny pixel-ish props */
function Kalash() {
  return (
    <div className="relative">
      <div className="mx-auto w-5 h-3 rounded-t-full bg-amber-700" />
      <div className="mx-auto w-6 h-4 rounded-b-full bg-pink-500 border border-amber-800/60" />
      <div className="mx-auto w-4 h-1 bg-green-700 -mt-1 rounded" />
    </div>
  );
}
function LeafPlate() {
  return (
    <div className="w-7 h-3 rounded-full bg-green-600 border border-green-800/60" />
  );
}
function HaldiBowl() {
  return (
    <div className="relative">
      <div className="mx-auto w-6 h-2 rounded-full bg-amber-800" />
      <div className="mx-auto w-5 h-2 -mt-1 rounded-full bg-yellow-300" />
    </div>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-pink-300 border border-pink-800/60 w-full px-4 py-2">
      <div className="text-xs uppercase tracking-wider text-amber-900/70">
        {label}
      </div>
      <div className="text-sm text-amber-900 font-semibold">{value}</div>
    </div>
  );
}
