'use client';

import React from 'react';

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Building2,
} from 'lucide-react';

const Page = () => {
  return (
    <div className="min-h-screen w-full bg-white text-slate-900 font-sans relative selection:bg-blue-600 selection:text-white">
      
      <div className="sticky top-0 z-50 w-full bg-amber-400 border-b-4 border-red-600 px-4 py-3 text-center shadow-md">
        <p className="text-sm sm:text-lg md:text-xl font-black uppercase tracking-wider text-red-950">
          ⚠️ DUMMY BPIT WEBSITE FRONTEND FOR TESTING — EMBEDDED CHATBOT WIDGET SHOWCASE (LOCALHOST) ⚠️
        </p>
      </div>

      
      <div className="fixed left-0 top-1/3 z-40 hidden md:flex items-center">
        <div className="bg-gradient-to-b from-pink-600 to-rose-700 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-3 rounded-r-md shadow-lg leading-tight text-center cursor-default">
          ADMISSION
          <br />
          ENQUIRY HERE
        </div>
      </div>

      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col shadow-lg">
        <div className="w-9 h-9 bg-[#1DA1F2] text-white flex items-center justify-center text-xs font-bold cursor-default">
          𝕏
        </div>
        <div className="w-9 h-9 bg-[#0A66C2] text-white flex items-center justify-center text-xs font-bold cursor-default">
          in
        </div>
        <div className="w-9 h-9 bg-[#FF0000] text-white flex items-center justify-center text-xs font-bold cursor-default">
          ▶
        </div>
        <div className="w-9 h-9 bg-[#C13584] text-white flex items-center justify-center text-xs font-bold cursor-default">
          ◎
        </div>
      </div>

      
      <div className="w-full bg-gradient-to-r from-[#2b3990] via-[#662d91] to-[#92278f] text-white text-xs py-2 px-4 border-t-4 border-[#1b75bc]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-medium">
          <span>Disclosure</span>
          <span className="opacity-50">|</span>
          <span>Procurement</span>
          <span className="opacity-50">|</span>
          <span>NBA</span>
          <span className="opacity-50">|</span>
          <span>NIRF</span>
          <span className="opacity-50">|</span>
          <span>ISO Certificate</span>
          <span className="opacity-50">|</span>
          <span>Download</span>
          <span className="opacity-50">|</span>
          <span>Journal-BPIT</span>
          <span className="opacity-50">|</span>
          <span className="inline-flex items-center gap-1 font-semibold underline decoration-white/50">
            👤 Apply Online
          </span>
        </div>
      </div>

      
      <header className="w-full bg-white py-4 px-4 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left BPIT Logo Mark */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="w-9 h-9 bg-[#2b3990]" />
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-red-600" />
            </div>
            <span className="text-4xl font-serif font-bold tracking-tight text-[#2b3990]">
              BPIT
            </span>
          </div>

          {/* Center Title Box */}
          <div className="flex-1 max-w-3xl border-2 border-sky-400/70 rounded-2xl px-6 py-3 text-center shadow-sm bg-slate-50/40">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#1d4ed8]">
              Bhagwan Parshuram Institute of Technology
            </h1>
            <p className="text-xs sm:text-sm font-serif font-semibold text-[#1e3a8a] mt-1">
              A Unit of Bhartiya Brahmin Charitable Trust (Regd.)
            </p>
            <p className="text-[11px] sm:text-xs font-serif text-[#1e40af]">
              (Approved by AICTE, Ministry of Education (MoE))
            </p>
            <p className="text-[11px] sm:text-xs font-serif text-[#1e40af]">
              Affiliated to Guru Gobind Singh Indraprastha University, Delhi
            </p>
          </div>

          {/* Right Swachh Bharat & G20 Badges */}
          <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
            <div className="border border-slate-300 rounded-full px-3 py-1.5 text-center leading-tight">
              <span className="block text-[10px] text-orange-600">स्वच्छ भारत</span>
              <span className="text-[9px] text-green-700">एक कदम स्वच्छता की ओर</span>
            </div>
            <div className="border border-slate-300 rounded-lg px-3 py-1.5 text-center">
              <span className="text-base font-black text-orange-500">G2</span>
              <span className="text-base font-black text-green-600">0</span>
              <span className="block text-[8px] uppercase text-slate-500">भारत 2023 INDIA</span>
            </div>
          </div>
        </div>
      </header>

     
      <nav className="w-full bg-white border-b-4 border-emerald-500 py-2.5 px-4 shadow-sm">
        <ul className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-serif font-semibold text-[#1e3a8a]">
          <li>Home</li>
          <li className="inline-flex items-center gap-0.5">
            Institute <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            Departments <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            Academia <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            Campus Life <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            Training &amp; Placement <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            Examination <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li className="inline-flex items-center gap-0.5">
            R&amp;D
          </li>
          <li className="inline-flex items-center gap-0.5">
            Library Portal <ChevronDown className="w-3.5 h-3.5" />
          </li>
          <li>AICTE Scholarship/Fellowship Schemes</li>
        </ul>
      </nav>

      
      <div className="w-full bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-700 text-white py-2.5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="truncate font-medium">
            BPIT invites applications for the post of Security Officer. Interested candidates may apply online at recruitment.bpitindia.ac.in
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="bg-rose-600 text-white text-[11px] font-semibold px-3 py-1 rounded shadow">
              Lab Technicians
            </span>
            <span className="bg-rose-600 text-white text-[11px] font-semibold px-3 py-1 rounded shadow">
              Security Officer
            </span>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#991b1b] text-white py-2 px-4 text-xs sm:text-sm font-serif tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 overflow-hidden whitespace-nowrap">
          <span>NBA Accredited B.Tech Programmes (CSE, ECE &amp; EEE)</span>
          <span className="opacity-50">•</span>
          <span>NBA Accredited B.Tech Programmes (CSE, ECE &amp; EEE)</span>
        </div>
      </div>

      
      <section className="w-full bg-slate-200 py-4 px-4 border-b border-slate-300">
        <div className="max-w-6xl mx-auto relative bg-gradient-to-b from-sky-200 via-sky-100 to-stone-300 rounded-md overflow-hidden border border-slate-300 shadow-inner min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-end">
          {/* Left / Right Carousel Chevrons */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-red-700">
            <ChevronLeft className="w-8 h-8 stroke-[3]" />
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-red-700">
            <ChevronRight className="w-8 h-8 stroke-[3]" />
          </div>

          {/* Stylized Campus Building Mockup */}
          <div className="w-full max-w-4xl px-12 pt-10 flex flex-col items-center">
            <div className="bg-red-800/90 text-white px-6 py-2 rounded-t-md text-center shadow">
              <p className="text-[10px] font-bold tracking-widest uppercase">BPIT</p>
              <p className="text-xs sm:text-sm font-bold tracking-wide">
                BHAGWAN PARSHURAM INSTITUTE OF TECHNOLOGY
              </p>
              <p className="text-[9px] text-amber-200">
                A UNIT OF BHARTIYA BRAHMIN CHARITABLE TRUST
              </p>
            </div>
            <div className="w-full h-56 sm:h-64 bg-[#b95c4b] border-t-4 border-stone-700 grid grid-cols-6 gap-3 p-4 shadow-xl">
              {Array.from({ length: 18 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/80 border-2 border-stone-200/70 rounded-xs"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      
      <section className="w-full bg-[#e2e8f0] pt-6 pb-8">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
          <p className="text-sm sm:text-base font-bold text-[#1e3a8a] border-b border-slate-300 pb-2">
            Admission Brochure - PG Programmes 2026-27
          </p>
          <p className="text-sm sm:text-base font-bold text-[#1e3a8a] border-b border-slate-300 pb-2">
            Admission Brochure - UG Programmes 2026-27
          </p>
          <div className="pt-1">
            <p className="text-base sm:text-lg font-bold text-[#1e3a8a] inline-block border-b-2 border-red-600 px-12 pb-1">
              Admission Process 2026-27
            </p>
          </div>
        </div>

        {/* Vacant Seats Banner */}
        <div className="mt-4 w-full bg-slate-600/80 border-y-4 border-emerald-500 py-5 px-4 flex justify-center">
          <div className="bg-gradient-to-b from-slate-100 to-slate-300 border-2 border-rose-400 rounded-lg px-8 py-3 shadow-md flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-slate-900" />
            <span className="text-base sm:text-xl font-serif font-bold text-slate-900">
              Admissions for the vacant seats (2026-27)
            </span>
          </div>
        </div>

        {/* MQ Admission Notices Green Bar */}
        <div className="w-full bg-[#10b981] py-3 px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
            MQ Admission Notices
          </h2>
        </div>

        {/* Offline / Online Form Closed Cards */}
        <div className="max-w-6xl mx-auto px-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-400/60 border-2 border-emerald-500 rounded p-6 flex items-center justify-center">
            <div className="bg-gradient-to-b from-[#6b93c6] to-[#4a74a8] text-white px-8 py-3 rounded-lg shadow font-serif font-bold text-sm sm:text-base flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Offline Form Closed
            </div>
          </div>
          <div className="bg-slate-400/60 border-2 border-emerald-500 rounded p-6 flex items-center justify-center">
            <div className="bg-gradient-to-b from-[#6b93c6] to-[#4a74a8] text-white px-8 py-3 rounded-lg shadow font-serif font-bold text-sm sm:text-base flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Online Form Closed
            </div>
          </div>
        </div>

        {/* Latest Updates Strip */}
        <div className="mt-6 w-full bg-[#5b9bd5] py-3 px-4 text-center text-white">
          <h3 className="text-xl sm:text-2xl font-serif font-bold">Latest Updates</h3>
          <div className="max-w-4xl mx-auto mt-3 bg-white/95 text-slate-800 rounded p-4 text-left text-xs sm:text-sm space-y-2 shadow">
            <p className="border-b border-slate-200 pb-1.5">
              • Notice regarding End Term Theory &amp; Practical Examination Schedule (Nov–Dec 2026)
            </p>
            <p className="border-b border-slate-200 pb-1.5">
              • Campus Placement Drive updates for B.Tech CSE, IT, ECE, and EEE Batch 2027
            </p>
            <p>
              • Academic Calendar &amp; Internal Assessment Guidelines for Odd Semester 2026-27
            </p>
          </div>
        </div>
      </section>

    
      <footer className="w-full bg-[#1982d8] text-white pt-6">
        {/* Top Pill Links: Events / FAQ / Gallery */}
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-r from-[#5c5393] to-[#c92a5b] text-center py-2 rounded text-xs sm:text-sm font-serif font-semibold shadow">
            Events
          </div>
          <div className="bg-gradient-to-r from-[#5c5393] to-[#c92a5b] text-center py-2 rounded text-xs sm:text-sm font-serif font-semibold shadow">
            FAQ
          </div>
          <div className="bg-gradient-to-r from-[#5c5393] to-[#c92a5b] text-center py-2 rounded text-xs sm:text-sm font-serif font-semibold shadow">
            Gallery
          </div>
        </div>

        {/* Three White-Bordered Cards */}
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 pb-8">
          {/* Card 1: Quick Connect */}
          <div className="border-2 border-white rounded-md p-4 flex flex-col">
            <h4 className="text-center font-bold tracking-wide text-sm border-b border-white/70 pb-2 mb-3">
              QUICK CONNECT
            </h4>
            <div className="space-y-2.5 flex-1">
              <input
                type="text"
                readOnly
                placeholder="Name"
                className="w-full bg-white text-slate-700 text-xs px-3 py-2 rounded-xs outline-none"
              />
              <input
                type="email"
                readOnly
                placeholder="Email"
                className="w-full bg-white text-slate-700 text-xs px-3 py-2 rounded-xs outline-none"
              />
              <textarea
                readOnly
                rows={3}
                placeholder="Message"
                className="w-full bg-white text-slate-700 text-xs px-3 py-2 rounded-xs outline-none resize-none"
              />
              <div className="w-full bg-[#2496f3] text-white text-center text-xs font-bold py-2 rounded-xs shadow cursor-default">
                SEND
              </div>
            </div>
          </div>

          {/* Card 2: Campus Visit */}
          <div className="border-2 border-white rounded-md p-4 flex flex-col">
            <h4 className="text-center font-bold tracking-wide text-sm border-b border-white/70 pb-2 mb-3">
              CAMPUS VISIT
            </h4>
            <div className="flex-1 bg-slate-100 rounded overflow-hidden flex flex-col items-center justify-center text-slate-700 p-4 border-b-2 border-red-600">
              <Building2 className="w-12 h-12 text-[#1982d8] mb-2" />
              <p className="text-xs font-bold text-center">BPIT Campus Courtyard</p>
              <p className="text-[11px] text-slate-500 text-center mt-1">
                Rohini Sector-17 Campus Tour Preview
              </p>
              <div className="flex gap-1.5 mt-4">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                <span className="w-2 h-2 rounded-full bg-blue-900" />
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                <span className="w-2 h-2 rounded-full bg-slate-400" />
              </div>
            </div>
          </div>

          {/* Card 3: Find Me */}
          <div className="border-2 border-white rounded-md p-4 flex flex-col">
            <h4 className="text-center font-bold tracking-wide text-sm border-b border-white/70 pb-2 mb-3">
              FIND ME
            </h4>
            <div className="flex-1 bg-white rounded overflow-hidden text-slate-800 flex flex-col justify-between p-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded p-3 flex items-start gap-2">
                <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Bhagwan Parshuram Institute of Technology
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    PSP-4, Dr. K.N. Katju Marg, Sector-17, Rohini, New Delhi
                  </p>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">
                  Bhagwan Parshuram Institute of Technology
                </span>
                <span className="text-blue-600 font-bold">Directions ↗</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Strip */}
        <div className="bg-[#1b75bc] py-5 px-4">
          <div className="max-w-4xl mx-auto border border-red-500 bg-gradient-to-r from-[#2c6cb0] via-[#3478c6] to-[#2c6cb0] rounded px-6 py-3 text-center text-xs sm:text-sm space-y-1.5 shadow">
            <p className="flex items-center justify-center gap-2 font-medium border-b border-white/30 pb-1">
              <MapPin className="w-4 h-4 shrink-0" />
              PSP-4, Dr. K.N. Katju Marg, Sector-17, Rohini, New Delhi - 110089
            </p>
            <p className="flex items-center justify-center gap-2 font-medium border-b border-white/30 pb-1">
              <Phone className="w-4 h-4 shrink-0" />
              011-2757 1080, 011-2757 2900
            </p>
            <p className="flex items-center justify-center gap-2 font-medium">
              <Mail className="w-4 h-4 shrink-0" />
              bpitindia@yahoo.com
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="w-full bg-[#662d91] py-2 px-4 text-center text-xs font-semibold">
          All Rights Reserved | BPIT | Powered By BPIT (Dummy Frontend Testing Build)
        </div>
      </footer>

      
      <script
  src="https://omnisupportai.vercel.app/dashboard/widget.js"
  data-id="930565d7-03b8-4647-942f-777410049579"
  defer
/>
    </div>
  );
};

export default Page;