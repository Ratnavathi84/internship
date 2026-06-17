/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Search, MapPin, Briefcase, Calendar, IndianRupee, ChevronRight, Clock, Zap, Code, FlaskConical, Heart, BookOpen, Calculator, Users } from "lucide-react";
import { Internship } from "./types";
import { MOCK_INTERNSHIPS } from "./data";

const BRANCHES = [
  { name: "Engineering", icon: Code, count: 154 },
  { name: "Science", icon: FlaskConical, count: 87 },
  { name: "Healthcare", icon: Heart, count: 42 },
  { name: "Business", icon: Briefcase, count: 96 },
  { name: "Arts", icon: BookOpen, count: 31 },
  { name: "Commerce", icon: Calculator, count: 65 },
];

export default function App() {
  const [internships] = useState<Internship[]>(MOCK_INTERNSHIPS);

  return (
    <div className="min-h-screen bg-[#F59E0B] text-neutral-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#F59E0B]/90 backdrop-blur-md border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-neutral-900 tracking-tight">CareerVerse<span className="text-[#1E3A8A]">AI</span></h1>
          <nav className="flex gap-6 text-sm font-medium text-neutral-800">
            <a href="#" className="hover:text-white transition">Find Internships</a>
            <a href="#" className="hover:text-white transition">Dashboard</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
        {/* Search Section */}
        <section className="text-center py-20 bg-white/40 rounded-3xl mb-16 border border-white/30 backdrop-blur-sm shadow-sm">
          <h2 className="text-5xl font-extrabold mb-6 tracking-tight text-neutral-900">Connect. Learn. Grow.</h2>
          <p className="text-neutral-800 mb-10 max-w-lg mx-auto">One platform, opportunities for every branch. Automatically updated daily.</p>
          <div className="max-w-2xl mx-auto flex gap-2 p-2 bg-[#F59E0B] border border-white/20 rounded-2xl shadow-inner">
            <input type="text" placeholder="Search by role, language, company..." className="flex-grow p-4 bg-transparent outline-none text-neutral-900 placeholder:text-neutral-700" />
            <button className="px-8 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 font-semibold text-white transition">Search</button>
          </div>
        </section>

        {/* Branches */}
        <section className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-white">Explore by Branch</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {BRANCHES.map((branch) => (
              <div key={branch.name} className="bg-white/40 border border-white/30 rounded-2xl p-6 hover:shadow-md transition flex flex-col items-center gap-4 text-center cursor-pointer">
                <branch.icon className="text-[#1E3A8A]" size={32} />
                <div>
                  <div className="font-semibold text-neutral-900">{branch.name}</div>
                  <div className="text-xs text-neutral-700">{branch.count} Opps</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Internships */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-semibold text-neutral-900 flex items-center gap-2"><Zap className="text-[#F59E0B]" /> Recently Added</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((job) => (
              <div key={job.id} className="group bg-white/40 border border-white/30 rounded-2xl p-6 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="size-12 rounded-xl bg-[#F59E0B] flex items-center justify-center font-bold text-neutral-900">{job.logo}</div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold uppercase tracking-wider">Free</span>
                </div>
                <h4 className="text-lg font-semibold text-neutral-900 mb-1 group-hover:text-[#1E3A8A] transition">{job.title}</h4>
                <p className="text-sm text-neutral-700 mb-4">{job.company} • {job.branch}</p>
                <div className="flex flex-wrap gap-2 text-xs text-neutral-800 mb-6">
                  <div className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded border border-white/20"><MapPin size={12}/>{job.location}</div>
                  <div className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded border border-white/20"><Calendar size={12}/>{job.duration}</div>
                </div>
                <button className="w-full py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 font-semibold text-white transition">
                  Details
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
