const EXAMPLE_PROMPTS = [
  "I need a registration form for a doctors' conference with Name, Medical License Number, and Dietary Restrictions",
  "I need a registration form for a Fintech conference with Name, Mobile number, and their business pain points",
  "Create a job application form for a software engineer role with Name, Email, Years of Experience, Tech Stack, and LinkedIn URL",
  "Build a product feedback form with Customer Name, Email, Product Rating, and Feedback Comments",
];

/**
 * PromptBox — textarea + example chips + generate button
 * @param {{ onGenerate: (prompt: string) => void, isLoading: boolean }} props
 */
export default function PromptBox({ onGenerate, isLoading }) {
  const [prompt, setPrompt] = window.React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || isLoading) return;
    onGenerate(trimmed);
  };

  const handleChipClick = (example) => {
    setPrompt(example);
  };

  return (
    <section className="animate-fade-in">
      {/* Hero Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-black text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse-slow" />
          Powered by Gemini AI
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          FormCraft <span className="text-brand-400">AI</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          Describe the form you need in plain English - get a fully functional,
          tagged form instantly.
        </p>
      </div>

      {/* Prompt Form */}
      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
        <div>
          <label htmlFor="prompt-input" className="label-text text-base mb-2">
            Describe your requirements
          </label>
          <textarea
            id="prompt-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            placeholder="e.g. I need a registration form for a doctors' conference with Name, Medical License Number, and Dietary Restrictions"
            className="input-base resize-none text-sm leading-relaxed"
            disabled={isLoading}
          />
        </div>

        {/* Example chips */}
        <div>
          <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">
            Try an example
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_PROMPTS.map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleChipClick(ex)}
                disabled={isLoading}
                className="chip"
                title={ex}
              >
                <span className="text-brand-400">✦</span>
                {ex.length > 55 ? ex.slice(0, 55) + '…' : ex}
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          id="generate-form-btn"
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="btn-primary w-full justify-center text-base py-3.5"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Generating your form…
            </>
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Form
            </>
          )}
        </button>
      </form>
    </section>
  );
}
