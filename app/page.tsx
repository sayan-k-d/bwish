"use client";
import React, { useState, useEffect } from "react";
import { Sparkles, Heart, Star, Gift } from "lucide-react";

interface Balloon {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
}

interface Confetti {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
  color: string;
}

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
}

interface ConfettiBlast {
  id: number;
  left: number;
  angle: number;
  velocity: number;
  color: string;
}

export default function BirthdayWish() {
  const [showContent, setShowContent] = useState<boolean>(false);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [confettiBlasts, setConfettiBlasts] = useState<ConfettiBlast[]>([]);
  const [cakeCandles, setCakeCandles] = useState<number[]>([1, 2, 3, 4, 5]);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500);

    // Generate balloons
    const newBalloons = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 8 + Math.random() * 4,
      color: ["#FF6B9D", "#C44569", "#A8E6CF", "#FFD93D", "#6BCF7F", "#845EC2"][
        Math.floor(Math.random() * 6)
      ],
    }));
    setBalloons(newBalloons);

    // Generate confetti
    const newConfetti = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      rotation: Math.random() * 360,
      color: ["#FF6B9D", "#FFD93D", "#A8E6CF", "#C44569", "#845EC2", "#6BCF7F"][
        Math.floor(Math.random() * 6)
      ],
    }));
    setConfetti(newConfetti);

    // Generate floating hearts
    const heartInterval = setInterval(() => {
      setFloatingHearts((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: 15 + Math.random() * 15,
        },
      ]);
    }, 1500);

    // Confetti blasts at intervals
    const blastInterval = setInterval(() => {
      const blastConfetti = Array.from({ length: 50 }, (_, i) => ({
        id: Date.now() + i,
        left: 50 + (Math.random() - 0.5) * 30,
        angle: (Math.random() - 0.5) * 180,
        velocity: 3 + Math.random() * 4,
        color: [
          "#FF6B9D",
          "#FFD93D",
          "#A8E6CF",
          "#C44569",
          "#845EC2",
          "#6BCF7F",
        ][Math.floor(Math.random() * 6)],
      }));
      setConfettiBlasts((prev) => [...prev, ...blastConfetti]);

      setTimeout(() => {
        setConfettiBlasts((prev) => prev.slice(50));
      }, 3000);
    }, 4000);

    // Candle blowing animation
    const candleInterval = setInterval(() => {
      setCakeCandles((prev) => {
        if (prev.length === 0) return [1, 2, 3, 4, 5];
        return prev.slice(0, -1);
      });
    }, 3000);

    return () => {
      clearInterval(heartInterval);
      clearInterval(blastInterval);
      clearInterval(candleInterval);
    };
  }, []);

  useEffect(() => {
    if (floatingHearts.length > 20) {
      setFloatingHearts((prev) => prev.slice(-20));
    }
  }, [floatingHearts]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900">
      {/* Animated background gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 animate-pulse"
        style={{ animationDuration: "4s" }}
      ></div>

      {/* Balloons */}
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute bottom-0"
          style={{
            left: `${balloon.left}%`,
            animation: `float ${balloon.duration}s ease-in-out ${balloon.delay}s infinite`,
            filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.3))",
          }}
        >
          {/* Balloon body */}
          <div
            className="relative w-12 h-16 sm:w-14 sm:h-18 md:w-16 md:h-20"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${balloon.color}dd, ${balloon.color} 45%, ${balloon.color}aa)`,
              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              animation: `sway ${balloon.duration * 0.5}s ease-in-out ${balloon.delay}s infinite`,
            }}
          >
            {/* Shine highlight */}
            <div
              className="absolute top-1.5 left-2 w-5 h-6 sm:top-2 sm:left-3 sm:w-6 sm:h-8 rounded-full opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, white, transparent 60%)",
              }}
            ></div>
            {/* Secondary highlight */}
            <div
              className="absolute top-3 right-1.5 w-2.5 h-3 sm:top-4 sm:right-2 sm:w-3 sm:h-4 rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, white, transparent 70%)",
              }}
            ></div>
          </div>

          {/* Balloon knot */}
          <div
            className="absolute left-1/2 -translate-x-1/2 w-3 h-4"
            style={{
              top: "100%",
              background: `linear-gradient(to bottom, ${balloon.color}aa, ${balloon.color}66)`,
              clipPath: "polygon(40% 0%, 60% 0%, 70% 100%, 30% 100%)",
            }}
          ></div>

          {/* String */}
          <svg
            className="absolute left-1/2 -translate-x-1/2"
            style={{ top: "calc(100% + 6px)" }}
            width="2"
            height="60"
          >
            <path
              d="M 1 0 Q 3 15, 1 30 T 1 60"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.5"
              fill="none"
              style={{
                filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.2))",
              }}
            />
          </svg>
        </div>
      ))}

      {/* Confetti */}
      {confetti.map((item) => (
        <div
          key={item.id}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: `${item.left}%`,
            top: "-10px",
            backgroundColor: item.color,
            animation: `fall ${item.duration}s linear ${item.delay}s infinite`,
            transform: `rotate(${item.rotation}deg)`,
            opacity: 0.9,
          }}
        ></div>
      ))}

      {/* Floating hearts */}
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 text-pink-300 opacity-60"
          style={{
            left: `${heart.left}%`,
            animation: "floatHeart 6s ease-out forwards",
            fontSize: `${heart.size}px`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Confetti Blasts */}
      {confettiBlasts.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-3 h-3 rounded-full"
          style={
            {
              left: `${particle.left}%`,
              top: "50%",
              backgroundColor: particle.color,
              animation: `blast 3s ease-out forwards`,
              transform: `rotate(${particle.angle}deg)`,
              ["--blast-velocity" as any]: particle.velocity,
              ["--blast-angle" as any]: `${particle.angle}deg`,
            } as React.CSSProperties
          }
        ></div>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8 sm:py-12">
        <div
          className={`text-center transform transition-all duration-2000 w-full ${
            showContent ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        >
          {/* Sparkle decoration */}
          <div className="flex justify-center gap-4 sm:gap-6 mb-6 sm:mb-8 animate-bounce px-4">
            <Sparkles className="text-yellow-300 w-8 h-8 sm:w-10 sm:h-10" />
            <Star className="text-pink-300 w-10 h-10 sm:w-12 sm:h-12" />
            <Sparkles className="text-yellow-300 w-8 h-8 sm:w-10 sm:h-10" />
          </div>

          {/* Main heading */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-300 via-purple-300 to-yellow-300 bg-clip-text text-transparent animate-shimmer px-4"
            style={{
              backgroundSize: "200% auto",
              animation: "shimmer 3s linear infinite",
            }}
          >
            Happy Birthday
          </h1>

          {/* Name with special styling */}
          <div className="relative inline-block mb-8 sm:mb-12 px-4">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 drop-shadow-2xl animate-pulse"
              style={{
                textShadow:
                  "0 0 20px #FF6B9D, 0 0 40px #C44569, 0 0 60px #845EC2",
                animationDuration: "2s",
              }}
            >
              Shibangi
            </h2>
            <div
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 animate-spin"
              style={{ animationDuration: "3s" }}
            >
              <Gift className="text-yellow-300 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
            </div>
          </div>

          {/* Message */}
          <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 text-base sm:text-lg md:text-xl lg:text-2xl text-pink-100 font-light leading-relaxed px-4">
            <p
              className="animate-fadeIn text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-yellow-200"
              style={{
                animationDelay: "1s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              {"The best is yet to come ✨"}
            </p>

            <p
              className="animate-fadeIn"
              style={{
                animationDelay: "3s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              May your day be filled with laughter, your heart with joy,
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>and your year with endless
              possibilities 🌈
            </p>

            <p
              className="animate-fadeIn text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-purple-200"
              style={{
                animationDelay: "5s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              {"You make the world brighter just by being in it 🌟"}
            </p>

            <p
              className="animate-fadeIn"
              style={{
                animationDelay: "7s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              {"Here's to celebrating the amazing person you are"}
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>and all the beautiful moments
              yet to unfold 🎨
            </p>

            <p
              className="animate-fadeIn text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-pink-200 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
              style={{
                animationDelay: "9s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              <span>
                {"May your dreams take flight like stars in the night sky 🌠"}
              </span>
              <Star className="text-yellow-300 w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />
            </p>

            <p
              className="animate-fadeIn"
              style={{
                animationDelay: "11s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              Wishing you a year filled with love, success, and countless
              reasons to smile 😊
            </p>

            <p
              className="animate-fadeIn flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xl sm:text-2xl md:text-3xl font-semibold text-rose-200"
              style={{
                animationDelay: "13s",
                animationDuration: "2s",
                animationFillMode: "backwards",
              }}
            >
              Cheers to you today and always 🥂
              <Heart className="text-pink-400 w-7 h-7 sm:w-8 sm:h-8 animate-pulse" />
            </p>
          </div>

          {/* Animated Birthday Cake */}
          <div className="mt-12 sm:mt-16 flex justify-center px-4">
            <div className="relative scale-75 sm:scale-90 md:scale-100">
              {/* Cake layers */}
              <div className="relative">
                {/* Bottom layer */}
                <div className="w-40 sm:w-48 h-14 sm:h-16 bg-gradient-to-b from-pink-400 to-pink-500 rounded-lg shadow-2xl"></div>
                {/* Frosting waves bottom */}
                <div className="absolute top-0 left-0 right-0 flex justify-around">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-5 sm:w-6 h-2 sm:h-3 bg-pink-300 rounded-b-full"
                    ></div>
                  ))}
                </div>

                {/* Middle layer */}
                <div className="w-32 sm:w-40 h-12 sm:h-14 bg-gradient-to-b from-purple-400 to-purple-500 rounded-lg shadow-xl mx-auto -mt-2 relative z-10"></div>
                {/* Frosting waves middle */}
                <div className="absolute top-12 sm:top-14 left-4 right-4 flex justify-around">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="w-4 sm:w-5 h-2 sm:h-3 bg-purple-300 rounded-b-full"
                    ></div>
                  ))}
                </div>

                {/* Top layer */}
                <div className="w-24 sm:w-32 h-10 sm:h-12 bg-gradient-to-b from-yellow-300 to-yellow-400 rounded-lg shadow-lg mx-auto -mt-2 relative z-20"></div>
                {/* Frosting waves top */}
                <div className="absolute top-22 sm:top-26 left-8 right-8 flex justify-around">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 sm:w-4 h-1.5 sm:h-2 bg-yellow-200 rounded-b-full"
                    ></div>
                  ))}
                </div>

                {/* Candles */}
                <div className="absolute -top-10 sm:-top-12 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-30">
                  {cakeCandles.map((candle, i) => (
                    <div key={i} className="relative animate-fadeIn">
                      {/* Candle stick */}
                      <div className="w-1.5 sm:w-2 h-8 sm:h-10 bg-gradient-to-b from-red-400 to-red-500 rounded-sm shadow-md"></div>
                      {/* Flame */}
                      <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                        <div className="relative w-2.5 sm:w-3 h-4 sm:h-5">
                          <div className="absolute inset-0 bg-yellow-400 rounded-full animate-flicker blur-sm"></div>
                          <div
                            className="absolute inset-0 bg-orange-400 rounded-full animate-flicker"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                        </div>
                      </div>
                      {/* Glow */}
                      <div className="absolute -top-4 sm:-top-5 left-1/2 -translate-x-1/2 w-6 sm:w-8 h-6 sm:h-8 bg-yellow-300 rounded-full blur-xl opacity-50 animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative elements on cake */}
              <div
                className="absolute top-6 sm:top-8 left-2 sm:left-4 text-xl sm:text-2xl animate-bounce"
                style={{ animationDelay: "0.5s", animationDuration: "2s" }}
              >
                🎀
              </div>
              <div
                className="absolute top-8 sm:top-12 right-2 sm:right-4 text-xl sm:text-2xl animate-bounce"
                style={{ animationDelay: "1s", animationDuration: "2s" }}
              >
                🌸
              </div>
              <div
                className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 text-lg sm:text-xl animate-bounce"
                style={{ animationDelay: "0.3s", animationDuration: "2.2s" }}
              >
                💝
              </div>
              <div
                className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 text-lg sm:text-xl animate-bounce"
                style={{ animationDelay: "0.7s", animationDuration: "1.8s" }}
              >
                ⭐
              </div>
            </div>
          </div>

          {/* Additional decorative emojis */}
          <div className="mt-8 sm:mt-12 flex justify-center gap-4 sm:gap-6 md:gap-8 flex-wrap px-4">
            <div
              className="text-3xl sm:text-4xl md:text-5xl animate-bounce"
              style={{ animationDuration: "2s" }}
            >
              🎉
            </div>
            <div
              className="text-3xl sm:text-4xl md:text-5xl animate-bounce"
              style={{ animationDuration: "2.2s", animationDelay: "0.2s" }}
            >
              🎊
            </div>
            <div
              className="text-3xl sm:text-4xl md:text-5xl animate-bounce"
              style={{ animationDuration: "1.8s", animationDelay: "0.4s" }}
            >
              🎈
            </div>
            <div
              className="text-3xl sm:text-4xl md:text-5xl animate-bounce"
              style={{ animationDuration: "2.1s", animationDelay: "0.1s" }}
            >
              🎁
            </div>
            <div
              className="text-3xl sm:text-4xl md:text-5xl animate-bounce"
              style={{ animationDuration: "1.9s", animationDelay: "0.3s" }}
            >
              🌟
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-100vh) rotate(5deg);
          }
        }

        @keyframes sway {
          0%, 100% {
            transform: rotate(-3deg);
          }
          50% {
            transform: rotate(3deg);
          }
        }

        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes floatHeart {
          0% {
            transform: translateY(0) scale(0);
            opacity: 0;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh) scale(1);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blast {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(
              calc(cos(var(--blast-angle)) * var(--blast-velocity) * 100px),
              calc(sin(var(--blast-angle)) * var(--blast-velocity) * 100px)
            ) scale(0);
            opacity: 0;
          }
        }

        @keyframes flicker {
          0%, 100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
          50% {
            transform: scale(1.1) translateY(-2px);
            opacity: 0.8;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }

        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
