import { useState } from 'react';

/**
 * Renders a single field based on the schema field definition.
 * All elements are pure React — no dangerouslySetInnerHTML used.
 */
function FieldRenderer({ field, value, onChange }) {
  const { id, label, type, placeholder, required, options } = field;

  const inputClass = 'input-base';

  const handleChange = (e) => onChange(id, e.target.value);
  const handleCheckChange = (option, checked) => {
    const current = Array.isArray(value) ? value : [];
    const updated = checked
      ? [...current, option]
      : current.filter((v) => v !== option);
    onChange(id, updated);
  };

  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            id={id}
            name={id}
            value={value || ''}
            onChange={handleChange}
            placeholder={placeholder}
            required={required}
            rows={4}
            className={`${inputClass} resize-none`}
          />
        );

      case 'select':
        return (
          <select
            id={id}
            name={id}
            value={value || ''}
            onChange={handleChange}
            required={required}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="" disabled>Select an option…</option>
            {(options || []).map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <fieldset className="space-y-2 mt-1">
            {(options || []).map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name={id}
                  value={opt}
                  checked={value === opt}
                  onChange={handleChange}
                  required={required}
                  className="w-4 h-4 accent-indigo-500 cursor-pointer"
                />
                <span className="text-slate-300 text-sm group-hover:text-white transition-colors">
                  {opt}
                </span>
              </label>
            ))}
          </fieldset>
        );

      case 'checkbox':
        return (
          <fieldset className="space-y-2 mt-1">
            {(options || []).map((opt) => {
              const checked = Array.isArray(value) && value.includes(opt);
              return (
                <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    name={id}
                    value={opt}
                    checked={checked}
                    onChange={(e) => handleCheckChange(opt, e.target.checked)}
                    className="w-4 h-4 accent-indigo-500 cursor-pointer rounded"
                  />
                  <span className="text-slate-300 text-sm group-hover:text-white transition-colors">
                    {opt}
                  </span>
                </label>
              );
            })}
          </fieldset>
        );

      default:
        // text, email, tel, number, date
        return (
          <input
            id={id}
            type={type}
            name={id}
            value={value || ''}
            onChange={handleChange}
            placeholder={placeholder}
            required={required}
            className={inputClass}
          />
        );
    }
  };

  return (
    <div className="animate-slide-up space-y-1.5">
      <label htmlFor={type === 'radio' || type === 'checkbox' ? undefined : id} className="label-text">
        {label}
        {required && <span className="field-required" aria-label="required">*</span>}
        <span className="ml-2 text-xs font-mono text-slate-600 select-none">
          #{field.metaTag}
        </span>
      </label>
      {renderInput()}
    </div>
  );
}

/**
 * FormRenderer — renders the full schema as a styled React form.
 * @param {{ schema: Object, onSubmit: (data: Array) => void, onReset: () => void }} props
 */
export default function FormRenderer({ schema, onSubmit, onReset }) {
  const [values, setValues] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (id, value) => {
    setValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const taggedData = schema.fields.map((field) => ({
      fieldId: field.id,
      label: field.label,
      metaTag: field.metaTag,
      type: field.type,
      value: values[field.id] ?? (field.type === 'checkbox' ? [] : ''),
    }));

    onSubmit(taggedData);
  };

  return (
    <section className="animate-slide-up">
      {/* Form header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-400" />
            <span className="text-xs font-semibold text-accent-400 uppercase tracking-widest">
              Generated Form
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white">{schema.formTitle}</h2>
          {schema.formDescription && (
            <p className="text-slate-400 text-sm mt-1">{schema.formDescription}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="btn-secondary text-sm shrink-0 ml-4"
          id="reset-form-btn"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          New Prompt
        </button>
      </div>

      {/* Schema pill summary */}
      <div className="flex flex-wrap gap-2 mb-6">
        {schema.fields.map((f) => (
          <span
            key={f.id}
            className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-xs font-mono"
          >
            {f.type} · {f.metaTag}
          </span>
        ))}
      </div>

      {/* Actual form */}
      <form
        id="generated-form"
        onSubmit={handleSubmit}
        className="glass-card p-6 md:p-8 space-y-6"
        noValidate={false}
      >
        {schema.fields.map((field) => (
          <FieldRenderer
            key={field.id}
            field={field}
            value={values[field.id]}
            onChange={handleChange}
          />
        ))}

        <div className="pt-2">
          <button
            id="submit-form-btn"
            type="submit"
            className="btn-primary w-full justify-center text-base py-3.5"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {schema.submitLabel || 'Submit'}
          </button>
        </div>
      </form>
    </section>
  );
}
