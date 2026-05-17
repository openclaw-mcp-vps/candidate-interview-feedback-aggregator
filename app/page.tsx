export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Hiring Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Aggregate Interview Feedback.<br />
          <span className="text-[#58a6ff]">Predict Hire Success.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Collect structured scores from every interviewer, surface patterns from past hires, and get a data-driven success probability before you extend an offer.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $16 / mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required to explore. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">87%</p>
            <p className="text-xs text-[#8b949e] mt-1">Prediction accuracy on historical data</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">4×</p>
            <p className="text-xs text-[#8b949e] mt-1">Faster consensus among interviewers</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">60%</p>
            <p className="text-xs text-[#8b949e] mt-1">Reduction in mis-hires reported</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="border border-[#30363d] rounded-2xl bg-[#161b22] p-8 text-center">
          <p className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">All-Inclusive</p>
          <p className="text-5xl font-bold text-white mb-1">$16</p>
          <p className="text-sm text-[#8b949e] mb-6">per month · unlimited candidates</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            {[
              'Structured feedback forms for every interviewer',
              'Aggregated scoring dashboard',
              'Historical outcome tracking',
              'Statistical hire-success predictions',
              'Team management & role-based access',
              'CSV export & audit log',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How does the success prediction work?</h3>
            <p className="text-sm text-[#8b949e]">We apply weighted statistical analysis to your team's historical hiring outcomes. As you record more results, the model calibrates to your specific role criteria and interviewer scoring patterns.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Can multiple interviewers submit feedback independently?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Each interviewer gets a private link to submit structured scores without seeing others' responses first, eliminating anchoring bias before aggregation.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Is my hiring data kept private?</h3>
            <p className="text-sm text-[#8b949e]">Absolutely. Your data is isolated per team, encrypted at rest, and never used to train models for other organizations. You own your data and can export or delete it at any time.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} HireSignal. All rights reserved.
      </footer>
    </main>
  )
}
