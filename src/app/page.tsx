"use client";

import { useState } from "react";

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-yellow-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [awardName, setAwardName] = useState("");
  const [category, setCategory] = useState("");
  const [eligibilityCriteria, setEligibilityCriteria] = useState("");
  const [keyAchievements, setKeyAchievements] = useState("");
  const [notableMetrics, setNotableMetrics] = useState("");
  const [testimonials, setTestimonials] = useState("");
  const [innovationClaims, setInnovationClaims] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!awardName.trim()) { setError("Please enter the award name."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awardName, category, eligibilityCriteria, keyAchievements, notableMetrics, testimonials, innovationClaims }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-yellow-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🏆</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Award Application Generator</h1>
            <p className="text-xs text-slate-400">Award nominations · PR packages · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Win the Recognition You Deserve 🏆</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate complete award nomination packages with narrative essays, evidence checklists, and scoring self-assessments.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏆 Award Name *</label>
              <input value={awardName} onChange={(e) => setAwardName(e.target.value)}
                placeholder="e.g. SaaS Awards — Best Product"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📂 Category</label>
              <input value={category} onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Best B2B SaaS Product"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">✅ Eligibility Criteria</label>
            <input value={eligibilityCriteria} onChange={(e) => setEligibilityCriteria(e.target.value)}
              placeholder="e.g. Products launched in the past 12 months..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🚀 Key Achievements</label>
            <textarea value={keyAchievements} onChange={(e) => setKeyAchievements(e.target.value)} rows={2}
              placeholder="e.g. Launched AI feature used by 10K+ customers, reduced churn by 25%..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">📊 Notable Metrics</label>
              <input value={notableMetrics} onChange={(e) => setNotableMetrics(e.target.value)}
                placeholder="e.g. $2M ARR, 500 customers, 4.8 star rating"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">💬 Testimonials Available</label>
              <input value={testimonials} onChange={(e) => setTestimonials(e.target.value)}
                placeholder="e.g. 3 customer quotes from enterprise clients"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
          </div>
          <div>
            <label className="text-white font-semibold text-sm block mb-2">💡 Innovation Claims</label>
            <input value={innovationClaims} onChange={(e) => setInnovationClaims(e.target.value)}
              placeholder="e.g. First AI-powered feature in this category, patent pending..."
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating award nomination...</> : <><span>🏆</span> Generate Award Nomination Package</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-yellow-500/10 border-b border-yellow-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <p className="text-yellow-300 font-bold text-sm">Award Nomination Package</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Award Application Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
