import { useState } from 'react';
import PromptBox from './components/PromptBox';
import FormRenderer from './components/FormRenderer';
import ResultsPanel from './components/ResultsPanel';
import LoadingSpinner from './components/LoadingSpinner';
import { generateFormSchema } from './api/llm';
import { validateSchema } from './utils/schemaValidator';

// Make React available globally for components that use window.React
import React from 'react';
window.React = React;

// App state machine
// idle → loading → form → submitted → idle (on reset)
const STATE = {
  IDLE: 'idle',
  LOADING: 'loading',
  FORM: 'form',
  SUBMITTED: 'submitted',
};

function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="animate-slide-up glass-card p-4 border-red-500/30 bg-red-500/5 flex items-start gap-3">
      <div className="w-9 h-9 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
        <svg className="w-5 h-5 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-red-300 text-sm">Something went wrong</p>
        <p className="text-red-400/80 text-sm mt-0.5 break-words">{message}</p>
      </div>
      <button onClick={onDismiss} className="text-slate-600 hover:text-slate-400 transition-colors shrink-0 mt-0.5" aria-label="Dismiss">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export default function App() {
  const [appState, setAppState] = useState(STATE.IDLE);
  const [schema, setSchema] = useState(null);
  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState(null);
  const [lastPrompt, setLastPrompt] = useState('');

  // Step 1 — User submits a prompt
  const handleGenerate = async (prompt) => {
    setError(null);
    setLastPrompt(prompt);
    setAppState(STATE.LOADING);

    try {
      const rawSchema = await generateFormSchema(prompt);
      const cleanSchema = validateSchema(rawSchema);
      setSchema(cleanSchema);
      setAppState(STATE.FORM);
    } catch (err) {
      setError(err.message);
      setAppState(STATE.IDLE);
    }
  };

  // Step 2 — User submits the generated form
  const handleFormSubmit = (taggedData) => {
    setSubmittedData(taggedData);
    setAppState(STATE.SUBMITTED);
  };

  // Reset to start
  const handleReset = () => {
    setSchema(null);
    setSubmittedData(null);
    setError(null);
    setAppState(STATE.IDLE);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top nav */}
      <header className="border-b border-white/5 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-white text-sm tracking-tight">FormCraft AI</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="hidden sm:inline">Generative UI · Dynamic Forms</span>
            <span className="w-1 h-1 rounded-full bg-slate-700 hidden sm:block" />
            <span className="font-mono text-brand-500">gemini-3.5-flash</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-10 md:py-16 space-y-6">

        {/* Error banner (shown above current view) */}
        {error && (
          <ErrorBanner message={error} onDismiss={() => setError(null)} />
        )}

        {/* State machine rendering */}
        {appState === STATE.IDLE && (
          <PromptBox
            onGenerate={handleGenerate}
            isLoading={false}
          />
        )}

        {appState === STATE.LOADING && (
          <>
            <PromptBox
              onGenerate={handleGenerate}
              isLoading={true}
            />
            <LoadingSpinner />
          </>
        )}

        {appState === STATE.FORM && schema && (
          <>
            {/* Show the original prompt as context */}
            <div className="flex items-start gap-3 glass-card px-4 py-3 text-sm text-slate-400">
              <svg className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="italic line-clamp-2">"{lastPrompt}"</p>
            </div>

            <FormRenderer
              schema={schema}
              onSubmit={handleFormSubmit}
              onReset={handleReset}
            />
          </>
        )}

        {appState === STATE.SUBMITTED && submittedData && schema && (
          <ResultsPanel
            data={submittedData}
            formTitle={schema.formTitle}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-5 text-center text-xs text-slate-600">
        FormCraft AI · Built with Vite + React + Gemini API · Local Dev
      </footer>
    </div>
  );
}
