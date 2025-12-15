import React, { useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

import {
  Flame,
  TrendingUp,
  Star,
  Code,
  Menu,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { Youtube, MapPin, Mail, Phone, ChevronUp } from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function HomePage() {
  const codeRef = useRef(null);

  const scrollingCode = `
#include <iostream>
#include <vector>
using namespace std;

int main() {
    cout << "Hello AlgoArena!" << endl;
    vector<int> nums = {1,2,3,4,5};
    for(int n : nums) cout << n << " ";
    return 0;
}
`;

  // AUTO SCROLL EFFECT
  useEffect(() => {
    const el = codeRef.current;
    if (!el) return;

    let pos = 0;
    const scroll = () => {
      pos += 1;
      el.scrollTop = pos;

      if (pos >= el.scrollHeight - el.clientHeight) pos = 0;
    };

    const interval = setInterval(scroll, 60);
    return () => clearInterval(interval);
  }, []);

  const statsData = [
  { name: "Problems Solved", value: 1250 },
  { name: "Active Users", value: 540 },
  { name: "Contests Hosted", value: 85 },
  { name: "Topics Covered", value: 42 },
];
  const features = [
    {
      icon: Flame,
      title: "Trending Problems",
      desc: "Hot & challenging problems updated frequently.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Battles",
      desc: "Compete live and climb the global leaderboard.",
    },
    {
      icon: Star,
      title: "Premium Experience",
      desc: "Blazing editor, instant compile, and code analytics.",
    },
  ];

  const why = [
    {
      icon: Code,
      title: "Lightning-Fast Judge",
      desc: "Optimized C++ backend ensures extremely fast execution.",
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      desc: "Track time, space, and performance metrics easily.",
    },
    {
      icon: Star,
      title: "Curated Problem Sets",
      desc: "Handpicked DSA questions for interviews and contests.",
    },
    {
      icon: Flame,
      title: "Competitive Battles",
      desc: "Challenge users & grow your global rank.",
    },
  ];

  const testimonials = [
    {
      name: "Aarav Sharma",
      role: "Software Engineer · Amazon",
      review:
        "AlgoArena helped me sharpen my data structures and problem solving mindset — absolutely game-changing!",
      img: "https://i.pravatar.cc/300?img=5",
    },
    {
      name: "Sara Johnson",
      role: "FAANG Candidate",
      review:
        "The competitive battle mode is addictive — it pushed me beyond my limits. Loved the real-time judging!",
      img: "https://i.pravatar.cc/300?img=22",
    },
    {
      name: "Yuta Nakamura",
      role: "ICPC Participant",
      review:
        "Smooth UI, fast compiler, and premium content. AlgoArena is easily one of the best platforms out there.",
      img: "https://i.pravatar.cc/300?img=19",
    },
  ];

  return (
    <div className="min-h-screen bg-[#070708] text-gray-200 overflow-hidden">
      {/* ::::: NAVBAR ::::: */}
      <nav className="w-full border-b border-[#212129] bg-[#0b0b10]/70 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-3xl font-extrabold text-white tracking-wide">
            Algo<span className="text-purple-500">Arena</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-gray-300">
            {["Features", "Reviews", "Why Us", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "")}`}
                className="hover:text-purple-400 transition"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="md:hidden">
            <Menu className="text-gray-300" size={28} />
          </button>
        </div>
      </nav>

      {/* ::::: HERO ::::: */}
      <section className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-6xl font-extrabold text-white leading-tight">
            Be a part of our <br />
            <span className="text-purple-500">Future Coders</span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-lg">
            A community of coders shaping the future. Learn, build and grow with
            the best minds in tech.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-7 py-3 rounded-xl text-lg transition">
              Start Learning
            </button>

            <button className="flex items-center gap-2 border border-gray-600 text-gray-300 px-7 py-3 rounded-xl hover:border-purple-500 hover:text-purple-400 transition">
              ▶ Watch Demo
            </button>
          </div>

          {/* SOCIALS */}
          <div className="flex gap-5 mt-8 text-gray-400">
            {[Linkedin, Github, Twitter].map((Icon, i) => (
              <Icon
                key={i}
                size={26}
                className="hover:text-purple-500 cursor-pointer transition"
              />
            ))}
          </div>
        </div>

        {/* RIGHT - AUTO SCROLLING CODE */}
        <div className="flex-1 relative">
          <div className="w-full max-w-md mx-auto bg-[#0F0F14] border border-[#2A2C35] rounded-2xl p-5 shadow-[0_0_70px_-10px_rgba(155,92,255,0.6)]">
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
            </div>

            <div
              ref={codeRef}
              className="h-60 overflow-y-hidden text-purple-300 text-sm font-mono whitespace-pre leading-relaxed"
            >
              {scrollingCode.repeat(4)}
            </div>
          </div>
        </div>
      </section>

      {/* ::::: FEATURES ::::: */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20 relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-extrabold tracking-tight text-white relative"
        >
          Powerful{" "}
          <span className="bg-gradient-to-r from-purple-500 to-fuchsia-400 bg-clip-text text-transparent">
            Features
          </span>
          <span className="block w-24 h-1 bg-purple-500 mx-auto mt-4 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.7)]"></span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-sm max-w-xl mx-auto mt-4"
        >
          Designed to help you code faster, learn smarter, and compete at your
          peak.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
          <div className="absolute inset-0 -z-10 pointer-events-none">
            <div className="w-72 h-72 bg-purple-500/10 blur-[150px] rounded-full absolute top-10 right-10"></div>
            <div className="w-64 h-64 bg-fuchsia-500/10 blur-[140px] rounded-full absolute bottom-10 left-10"></div>
          </div>

          {features.map((box, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08 }}
              className="group bg-[#14151C] rounded-2xl border border-transparent
                 hover:border-purple-500/60 hover:shadow-[0_0_35px_rgba(155,92,255,0.25)]
                 transition-all p-6 cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                        bg-gradient-to-br from-purple-500/10 to-transparent 
                        transition-all"></div>

              <div className="w-14 h-14 flex items-center justify-center bg-purple-500/15 
                        border border-purple-500/30 rounded-xl 
                        group-hover:border-purple-400 group-hover:scale-110 
                        transition duration-300">
                <box.icon
                  size={30}
                  className="text-purple-300 group-hover:text-purple-200 transition"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold text-white tracking-wide">
                {box.title}
              </h3>

              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                {box.desc}
              </p>

              <div className="mt-4 w-0 h-[2px] bg-purple-500 rounded-full group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ::::: WHY ::::: */}
      <section id="why" className="max-w-6xl mx-auto px-6 my-32 relative">
        <div className="absolute inset-0 -z-10">
          <div className="w-72 h-72 bg-purple-500/10 blur-[160px] rounded-full absolute top-0 left-0"></div>
          <div className="w-72 h-72 bg-fuchsia-500/10 blur-[160px] rounded-full absolute bottom-0 right-0"></div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-extrabold text-center text-white"
        >
          Why Choose <span className="text-purple-500">AlgoArena?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 max-w-2xl mx-auto mt-4"
        >
          Built for developers who crave progress — learn, compete, and level up
          with speed.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {why.map((box, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className="group relative bg-[#15161C] p-6 rounded-2xl border border-transparent
                   hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(155,92,255,0.25)]
                   transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition"></div>

              <div className="w-14 h-14 rounded-xl bg-purple-500/15 flex items-center justify-center 
                        border border-purple-500/30 group-hover:border-purple-400 transition-all">
                <box.icon
                  size={28}
                  className="text-purple-400 group-hover:scale-110 group-hover:rotate-6 transition duration-300"
                />
              </div>

              <h3 className="text-xl font-semibold mt-5 text-white">
                {box.title}
              </h3>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                {box.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>


       <section className="w-full bg-[#0f0f14] py-24 px-6 relative overflow-hidden">

  {/* 🔥 Neon Glow Background */}
  <div className="absolute inset-0 pointer-events-none -z-10">
    <div className="w-[450px] h-[450px] bg-purple-500/20 blur-[180px] rounded-full absolute -left-32 top-10" />
    <div className="w-[400px] h-[400px] bg-fuchsia-500/20 blur-[180px] rounded-full absolute -right-20 bottom-10" />
    <div className="w-[300px] h-[300px] bg-indigo-500/10 blur-[200px] rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
  </div>

  <div className="max-w-7xl mx-auto text-center space-y-16">

    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="space-y-4"
    >
     <h2 className="text-4xl font-extrabold text-center text-white">
          AlgoArena
          <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
            Achivments
          </span>
        </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        Our growth is powered by passionate developers worldwide, solving real challenges and leveling up daily.
      </p>
    </motion.div>

    {/* Combined Stats + Chart Container */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
      className="bg-[#15151f]/50 backdrop-blur-xl border border-[#2a2c35] rounded-3xl p-10 shadow-[0_0_60px_rgba(155,92,255,0.15)] hover:shadow-[0_0_70px_rgba(155,92,255,0.25)] transition-all duration-700"
    >

      {/* Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        {statsData.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            whileHover={{ scale: 1.08 }}
            className="p-6 rounded-2xl border border-[#2a2c35] bg-[#1c1c27] shadow-[0_0_25px_rgba(155,92,255,0.1)] hover:shadow-[0_0_30px_rgba(155,92,255,0.3)] transition-all"
          >
            <h3 className="text-4xl font-bold text-purple-400 drop-shadow-[0_0_10px_rgba(155,92,255,0.8)]">
              {stat.value}
            </h3>
            <p className="text-gray-300 mt-2">{stat.name}</p>
          </motion.div>
        ))}
      </div>

      {/* 📈 Smaller Chart */}
      <div className="w-full h-60 bg-[#191924] p-4 rounded-xl shadow-inner border border-[#2a2c38]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={statsData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#272836" />
            <XAxis dataKey="name" stroke="#ccc" fontSize={12} />
            <YAxis stroke="#ccc" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: "#1d1d29", border: "1px solid #333", color: "#fff" }} />
            <Bar dataKey="value" fill="#9b5cff" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </motion.div>
  </div>
</section>



      {/* ::::: TESTIMONIALS ::::: */}
      <section id="reviews" className="max-w-6xl mx-auto px-6 py-24 relative">
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="w-96 h-96 bg-purple-500/10 blur-[160px] rounded-full absolute left-[-80px] top-10" />
          <div className="w-80 h-80 bg-fuchsia-500/10 blur-[150px] rounded-full absolute right-[-60px] bottom-10" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-extrabold text-white"
        >
          What Developers <span className="text-purple-500">Say</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-sm max-w-xl mx-auto mt-4"
        >
          Real feedback from real coders leveling up with AlgoArena.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className="bg-[#14151C]/70 backdrop-blur-md border border-[#2a2c35] p-7 rounded-2xl 
                       shadow-[0_0_30px_rgba(155,92,255,0.07)] transition-all"
            >
              <img
                src={t.img}
                className="w-14 h-14 rounded-full border border-purple-500 mx-auto"
                alt={t.name}
              />

              <div className="flex justify-center gap-[4px] mt-4 text-purple-400 text-lg">
                {"★★★★★"}
              </div>

              <p className="text-gray-300 mt-4 italic leading-relaxed text-center">
                "{t.review}"
              </p>

              <div className="text-center mt-6">
                <h4 className="text-purple-400 font-semibold">{t.name}</h4>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================= FAQ SECTION ========================= */}
      <section id="faq" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-extrabold text-center text-white">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>

        <p className="text-gray-400 text-center mt-3">
          Get answers to common queries about AlgoArena.
        </p>

        {(() => {
          const faqs = [
            {
              q: "Is AlgoArena free to use?",
              a: "Yes! Core challenges are free. Upgraded features like Ranking Battles and AI Assist require a premium plan.",
            },
            {
              q: "Can I track my learning progress?",
              a: "Yes — your solved problems, accuracy, streaks, and XP levels are saved and shown in your dashboard.",
            },
            {
              q: "Does AlgoArena offer mock interviews?",
              a: "Absolutely. You can practice with both AI interviewers and real peer-matched interview sessions.",
            },
            {
              q: "Is this platform beginner friendly?",
              a: "100%. AlgoArena includes beginner paths, hints, breakdowns, and interactive tutorials.",
            },
          ];

          const [openIndex, setOpenIndex] = React.useState(null);

          return (
            <div className="mt-16 space-y-5">
              {faqs.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.1 }}
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className={`border border-[#24262d] bg-[#131417] p-6 rounded-xl cursor-pointer 
              transition-all shadow-md hover:shadow-purple-500/20 hover:border-purple-500/50 ${
                openIndex === index ? "border-purple-500 shadow-xl" : ""
              }`}
                >
                  <div className="flex justify-between items-center select-none">
                    <h3 className="text-lg font-semibold text-white">
                      {item.q}
                    </h3>

                    <motion.span
                      animate={{ rotate: openIndex === index ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-purple-500 text-3xl leading-none"
                    >
                      ›
                    </motion.span>
                  </div>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mt-3 text-gray-400 leading-relaxed"
                      >
                        {item.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          );
        })()}
      </section>

      {/* ::::: CAREER SECTION ::::: */}
     <section id="career-section" className="w-full bg-[#09090d] py-24 px-6">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    {/* ==== LEFT CONTENT ==== */}
    <div>
      <h2 className="text-5xl font-extrabold text-white leading-tight">
        Unlock Your Career Potential with{" "}
        <span className="text-purple-500">Our Expert Guidance</span>
      </h2>

      <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-2xl">
        We provide structured guidance, mentoring, and personalized learning paths 
        to help you become industry-ready and secure high-paying tech roles.
      </p>

      <ul className="mt-10 space-y-5 text-gray-300 text-lg">
        {[
          "Personalized mentorship to guide your career path",
          "Career resources & industry insights",
          "Hands-on learning and real-world project experience",
          "Connect with a strong global alumni network",
        ].map((item, i) => (
          <li
            key={i}
            className="flex items-center gap-3 hover:text-white transition"
          >
            <span className="text-green-500 text-2xl">✔</span> {item}
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button className="mt-10 bg-gradient-to-r from-purple-600 to-purple-500 
        hover:shadow-[0_0_35px_rgba(255,98,0,0.45)] transition text-white font-semibold px-8 py-4 
        rounded-xl shadow-[0_0_20px_rgba(255,98,0,0.25)] flex items-center gap-2">
        Start Learning 🚀
      </button>
    </div>


    {/* ==== FLOATING ICONS RIGHT SIDE ==== */}
    <div className="relative w-full h-[420px] flex justify-center items-center">

      {/* Glow effect background */}
      <div className="absolute w-80 h-80 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* Floating icons container */}
      <div className="relative flex flex-wrap justify-center gap-6 animate-[floatLoop_6s_linear_infinite]">

        {[
          "https://cdn.worldvectorlogo.com/logos/react-2.svg",
          "https://cdn.worldvectorlogo.com/logos/javascript-1.svg",
          "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
          "https://cdn.worldvectorlogo.com/logos/python-5.svg",
          "https://cdn.worldvectorlogo.com/logos/aws-2.svg",
          "https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg",
          "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
          "https://cdn.worldvectorlogo.com/logos/git-icon.svg",
          "https://cdn.worldvectorlogo.com/logos/docker.svg",
        ].map((logo, i) => (
          <img
            key={i}
            src={logo}
            className="w-12 md:w-14 opacity-90 hover:opacity-100 transition drop-shadow-[0_0_10px_rgba(255,128,0,0.5)] animate-[float_3.5s_ease-in-out_infinite]"
          />
        ))}

      </div>
    </div>
  </div>
</section>


<style>
{`
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }

  @keyframes floatLoop {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`}
</style>



<section className="w-full bg-[#0f0f14] py-24 px-6 relative overflow-hidden">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
    
    {/* LEFT: Form */}
    <div className="text-left space-y-6">
       <h2 className="text-5xl font-extrabold text-white leading-tight">
        Reach Out{" "}
        <span className="text-purple-500">Today</span>
      </h2>
      <p className="text-gray-400">
        Have a question or want to discuss your learning path? We’re here to assist you.
      </p>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Enter your full name"
          className="col-span-1 md:col-span-2 p-3 rounded-lg bg-[#1a1a24] text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="email"
          placeholder="Enter your email"
          className="p-3 rounded-lg bg-[#1a1a24] text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="tel"
          placeholder="Enter your phone number"
          className="p-3 rounded-lg bg-[#1a1a24] text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="text"
          placeholder="What's this about?"
          className="p-3 rounded-lg bg-[#1a1a24] text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <textarea
          rows="4"
          placeholder="Tell us more about your inquiry..."
          className="col-span-1 md:grid-cols-2 p-3 rounded-lg bg-[#1a1a24] text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        ></textarea>

        <button
          type="submit"
          className="col-span-1 md:col-span-2 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition"
        >
          Send Message 
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </form>
    </div>

    {/* RIGHT SECTION */}
    <div className="relative flex justify-center lg:justify-end">
      
      {/* Soft Glowing Background */}
      <div className="absolute -z-10 w-72 h-72 bg-purple-600 blur-[100px] opacity-40 rounded-full"></div>

      {/* Status Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-gray-700 shadow-lg">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span className="text-sm text-white">We are online now</span>
      </div>

      {/* Image */}
      <img
        src="https://coderarmy.in/assets/images/webp/contactmewebp.jpg"
        alt="Contact Illustration"
        className="w-80 h-80 object-contain rounded-lg shadow-[0_0_25px_rgba(155,92,255,0.5)] hover:scale-105 transition duration-300"
      />
    </div>

  </div>
</section>




      {/* ::::: FOOTER ::::: */}
     <footer className="bg-[#0b0b10] border-t border-[#1A1B20] py-14 relative text-gray-300">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 px-6 text-center lg:text-left">

        {/* Column 1: Brand */}
        <div>
          <h3 className="text-3xl font-bold text-purple-500 tracking-wide">AlgoArena</h3>
          <p className="text-gray-400 mt-2 text-sm">Sharpen your coding skills — one challenge at a time.</p>
        </div>

        {/* Column 2: Address */}
        <div>
          <h4 className="font-semibold text-white mb-4 text-lg">Contact</h4>
          <div className="space-y-2 text-sm">
            <p className="flex items-center justify-center lg:justify-start gap-2">
              <MapPin size={18} /> Bangalore, Karnataka, India
            </p>
            <p className="flex items-center justify-center lg:justify-start gap-2">
              <Mail size={18} />
              <a href="mailto:support@algoarena.com" className="hover:text-purple-400 transition">
                support@algoarena.com
              </a>
            </p>
            <p className="flex items-center justify-center lg:justify-start gap-2">
              <Phone size={18} />
              <a href="tel:+919876543210" className="hover:text-purple-400 transition">
                +91 9876543210
              </a>
            </p>
          </div>
        </div>

        {/* Column 3: Social */}
        <div>
          <h4 className="font-semibold text-white mb-4 text-lg">Social</h4>
          <div className="flex flex-col space-y-4 items-center lg:items-start">
            {[
              { icon: Github, url: "https://github.com", label: "GitHub" },
              { icon: Linkedin, url: "https://linkedin.com", label: "LinkedIn" },
              { icon: Twitter, url: "https://twitter.com", label: "Twitter" },
              { icon: Youtube, url: "https://youtube.com", label: "YouTube" },
            ].map(({ icon: Icon, url, label }, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-purple-500 transition"
              >
                <Icon size={20} /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 4: Navigation */}
        <div>
          <h4 className="font-semibold text-white mb-4 text-lg">Quick Links</h4>
          <div className="flex flex-col space-y-3 text-sm">
            <Link className="hover:text-purple-400 transition" to="/about">About Us</Link>
            <Link className="hover:text-purple-400 transition" to="/challenges">Challenges</Link>
            <Link className="hover:text-purple-400 transition" to="/pricing">Pricing</Link>
            <Link className="hover:text-purple-400 transition" to="/contact">Support</Link>
          </div>
        </div>

        {/* Column 5: Tutorial CTA */}
        <div>
          <h4 className="font-semibold text-white mb-4 text-lg">Learning Hub</h4>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white px-5 py-2 rounded-lg hover:shadow-[0_0_25px_rgba(155,92,255,0.5)] transition"
          >
            🎥 Latest Tutorial
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="w-[90%] mx-auto h-[1px] bg-[#1A1B20] my-10"></div>

      {/* Bottom Credits */}
      <p className="text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} AlgoArena. All rights reserved.
      </p>

      {/* Scroll to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="absolute right-6 bottom-6 bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-full shadow-lg transition"
      >
        <ChevronUp />
      </button>
    </footer>

    </div>
  );
}
