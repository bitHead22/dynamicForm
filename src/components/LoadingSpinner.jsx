/**
 * Skeleton loading placeholders while the LLM generates the schema.
 */
export default function LoadingSpinner() {
  return (
    <section className="animate-fade-in space-y-6">
      <div className="text-center space-y-3 py-4">
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full glass-card">
          <svg className="animate-spin w-5 h-5 text-brand-400" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-slate-300 font-medium">Gemini is crafting your form…</span>
        </div>
        <p className="text-slate-600 text-sm">Analysing your prompt and generating field schema</p>
      </div>

      {/* Skeleton card */}
      <div className="glass-card p-6 md:p-8 space-y-5">
        {/* Title skeleton */}
        <div className="shimmer-line h-7 w-2/3 rounded-lg bg-white/5" />
        <div className="shimmer-line h-4 w-1/2 rounded-lg bg-white/5" />

        <div className="border-t border-white/5 pt-5 space-y-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div className="shimmer-line h-4 w-1/4 rounded bg-white/5" />
              <div className="shimmer-line h-11 w-full rounded-xl bg-white/5" />
            </div>
          ))}
        </div>

        <div className="shimmer-line h-12 w-full rounded-xl bg-brand-900/20 mt-2" />
      </div>
    </section>
  );
}
