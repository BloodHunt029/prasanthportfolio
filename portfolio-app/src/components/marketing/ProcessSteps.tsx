export const PROCESS_STEPS = [
  {
    n: "1",
    title: "Free 15-minute call",
    desc: "Tell me about your business. I'll suggest what you need — and what you don't — with a fixed price.",
  },
  {
    n: "2",
    title: "Design preview",
    desc: "Pay 50% and see a working preview of your site within days. Request changes until you're happy.",
  },
  {
    n: "3",
    title: "Go live",
    desc: "Approve, pay the balance, and your site goes live on your own domain. I'll show you how to use it.",
  },
];

export function ProcessSteps({ title = "How It Works" }: { title?: string }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a192f]">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROCESS_STEPS.map((s) => (
          <div key={s.n} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 font-extrabold flex items-center justify-center">
              {s.n}
            </span>
            <h3 className="font-bold text-[#0a192f] mt-4">{s.title}</h3>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
