/**
 * ResultsPanel — displays the tagged form submission data.
 * @param {{ data: Array, formTitle: string, onReset: () => void }} props
 */
export default function ResultsPanel({ data, formTitle, onReset }) {
  const [copied, setCopied] = window.React.useState(false);

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback — select all
    }
  };

  return (
    <section className="animate-slide-up space-y-6">
      {/* Success banner */}
      <div className="glass-card p-5 border-accent-500/30 bg-accent-500/5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center shrink-0">
          <svg className="w-6 h-6 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-white">Form submitted successfully!</p>
          <p className="text-sm text-slate-400 mt-0.5">
            "{formTitle}" — {data.length} field{data.length !== 1 ? 's' : ''} captured and tagged below.
          </p>
        </div>
      </div>

      {/* Tagged field table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-semibold text-white text-sm">
            Tagged Field Mapping
          </h3>
          <span className="text-xs text-slate-500">{data.length} fields</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Field Label</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Meta Tag</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Value</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => {
                const displayValue = Array.isArray(row.value)
                  ? row.value.join(', ') || '—'
                  : row.value || '—';
                return (
                  <tr
                    key={row.fieldId}
                    className={`border-b border-white/5 transition-colors hover:bg-white/[0.02] ${i % 2 === 0 ? '' : 'bg-white/[0.01]'}`}
                  >
                    <td className="px-6 py-3.5 text-slate-200 font-medium">{row.label}</td>
                    <td className="px-6 py-3.5">
                      <span className="font-mono text-xs bg-brand-900/50 border border-brand-800/60 text-brand-300 px-2 py-1 rounded">
                        #{row.metaTag}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-slate-500 text-xs font-mono">{row.type}</td>
                    <td className="px-6 py-3.5 text-slate-300 max-w-xs truncate" title={displayValue}>
                      {displayValue}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Raw JSON */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-semibold text-white text-sm">Raw JSON Payload</h3>
          <button
            id="copy-json-btn"
            onClick={handleCopy}
            className="btn-secondary text-xs py-1.5 px-3"
          >
            {copied ? (
              <>
                <svg className="w-3.5 h-3.5 text-accent-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
                Copy JSON
              </>
            )}
          </button>
        </div>
        <pre className="p-6 text-xs text-slate-300 font-mono overflow-x-auto leading-relaxed bg-slate-950/40 max-h-72">
          {jsonString}
        </pre>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          id="generate-another-btn"
          onClick={onReset}
          className="btn-primary flex-1 justify-center"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Generate Another Form
        </button>
      </div>
    </section>
  );
}
