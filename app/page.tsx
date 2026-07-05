"use client";

import Image from "next/image";

export default function EllanSpecialDay() {
  return (
    <main className="min-h-screen bg-[#181a20] text-neutral-100 font-sans selection:bg-pink-500 selection:text-white overflow-hidden relative pb-10">
      {/* CUTE ANIMATIONS & GLOWS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes floatHeart {
          0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translateY(-100px) scale(1.5) rotate(15deg); opacity: 0; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-heart {
          animation: floatHeart 4s ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
        
        .glowing-frame {
          border: 3px solid rgba(244, 114, 182, 0.8);
          box-shadow: 0 0 15px rgba(244, 114, 182, 0.4), inset 0 0 10px rgba(244, 114, 182, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .glowing-frame:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 25px rgba(244, 114, 182, 0.7), inset 0 0 15px rgba(244, 114, 182, 0.4);
        }
      `,
        }}
      />

      {/* FLOATING HEARTS & STARS */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute top-20 left-[10%] text-2xl animate-heart"
          style={{ animationDelay: "0s" }}
        >
          💖
        </div>
        <div
          className="absolute top-40 right-[15%] text-xl animate-heart"
          style={{ animationDelay: "1.5s" }}
        >
          💕
        </div>
        <div
          className="absolute top-[40%] left-[5%] text-xl animate-heart"
          style={{ animationDelay: "2.5s" }}
        >
          💗
        </div>
        <div
          className="absolute top-[60%] right-[10%] text-3xl animate-heart"
          style={{ animationDelay: "0.8s" }}
        >
          💖
        </div>

        <div
          className="absolute top-32 right-[30%] text-yellow-200 animate-twinkle"
          style={{ animationDelay: "0s" }}
        >
          ✨
        </div>
        <div
          className="absolute top-1/2 left-[20%] text-yellow-200 animate-twinkle"
          style={{ animationDelay: "1s" }}
        >
          ✨
        </div>
      </div>

      {/* HEADER SECTION */}
      <header className="relative z-10 w-full pt-16 pb-10 flex flex-col items-center justify-center text-center px-6">
        <div className="relative mb-2">
          <span className="absolute -top-10 -right-12 font-serif text-5xl text-pink-400 -rotate-12 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]">
            love ♡
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-lg uppercase">
            Ellan's Special Day
          </h1>
        </div>
        <p className="text-sm md:text-lg text-pink-200 font-medium tracking-wide mt-2">
          Celebrating You! Happy Belated Birthday!
        </p>
      </header>

      {/* MAIN CONTENT GRID */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
        {/* Top Left Image */}
        <div className="relative w-full h-[450px] md:h-[350px] rounded-xl overflow-hidden glowing-frame bg-pink-100/10">
          <Image
            src="/images/1.jpeg"
            alt="Ellan 1"
            fill
            className="object-cover object-top md:object-center"
          />
        </div>

        {/* Top Middle Image */}
        <div className="relative w-full h-[450px] md:h-[350px] rounded-xl overflow-hidden glowing-frame bg-pink-100/10">
          <Image
            src="/images/2.jpeg"
            alt="Ellan 2"
            fill
            className="object-cover object-top"
          />
        </div>

        {/* Top Right Image */}
        <div className="relative w-full h-[450px] md:h-[350px] rounded-xl overflow-hidden glowing-frame bg-pink-100/10">
          <Image
            src="/images/3.jpeg"
            alt="Ellan 3"
            fill
            className="object-cover object-top md:object-center"
          />
        </div>

        {/* Bottom Left Image */}
        <div className="relative w-full h-[500px] md:h-[400px] rounded-xl overflow-hidden glowing-frame bg-pink-100/10 md:row-span-1">
          <Image
            src="/images/4.jpeg"
            alt="Ellan 4"
            fill
            className="object-cover object-top md:object-center"
          />
        </div>

        {/* Bottom Right Image */}
        <div className="relative w-full h-[450px] md:h-[400px] rounded-xl overflow-hidden glowing-frame bg-pink-100/10 md:col-span-2">
          <Image
            src="/images/5.jpeg"
            alt="Ellan 5"
            fill
            className="object-cover object-top md:object-center"
          />
        </div>

        {/* HEARTFELT LETTERS SECTION */}
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {/* Letter 1: The Apology */}
          <div className="relative w-full rounded-xl border-2 border-pink-300 bg-pink-50 p-6 md:p-8 shadow-[0_0_20px_rgba(244,114,182,0.2)] hover:shadow-[0_0_30px_rgba(244,114,182,0.4)] transition-shadow duration-300">
            <h3 className="text-xl font-bold text-pink-600 mb-3 border-b border-pink-200 pb-2">
              A Little Belated 🥺
            </h3>
            <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
              I know this is arriving a couple of days past July 3rd, and I am
              so sorry for the delay. The days moved a bit too fast, but my
              intent to celebrate you hasn't changed at all. You deserve all the
              joy in the world, not just on your birthday, but every single day.
            </p>
          </div>

          {/* Letter 2: Appreciation of Friendship */}
          <div className="relative w-full rounded-xl border-2 border-pink-300 bg-pink-50 p-6 md:p-8 shadow-[0_0_20px_rgba(244,114,182,0.2)] hover:shadow-[0_0_30px_rgba(244,114,182,0.4)] transition-shadow duration-300">
            <h3 className="text-xl font-bold text-pink-600 mb-3 border-b border-pink-200 pb-2">
              My Best Friend ✨
            </h3>
            <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
              Beyond being my amazing partner, you are genuinely my greatest
              friend. Thank you for always listening, for the endless laughs we
              share, and for being my rock. Life is simply better, brighter, and
              way more fun with you in my corner.
            </p>
          </div>

          {/* Letter 3: Love Letter */}
          <div className="relative w-full rounded-xl border-2 border-pink-300 bg-pink-50 p-6 md:p-8 shadow-[0_0_20px_rgba(244,114,182,0.2)] hover:shadow-[0_0_30px_rgba(244,114,182,0.4)] transition-shadow duration-300">
            <h3 className="text-xl font-bold text-pink-600 mb-3 border-b border-pink-200 pb-2">
              My Love ❤️
            </h3>
            <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
              Even with you working so far away from our country right now, you
              are the closest thing to my heart. The distance is tough, but what
              we have is so much stronger. I love you deeply, I miss you, and I
              am incredibly proud of everything you are doing out there.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER BORDER */}
      <div className="mt-16 border-b-[20px] border-pink-300 w-full flex flex-col items-center justify-center pt-8 pb-4 bg-[#181a20]">
        <p className="text-pink-300 font-semibold text-sm">
          Happy Belated Birthday, Ellan!
        </p>
        <p className="text-pink-400/80 text-xs mt-1">
          Made with ❤️ for my girl.
        </p>
      </div>
    </main>
  );
}
