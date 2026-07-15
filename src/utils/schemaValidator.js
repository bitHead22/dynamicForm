const ALLOWED_TYPES = new Set([
  'text', 'email', 'tel', 'number', 'textarea',
  'select', 'checkbox', 'radio', 'date',
]);

/**
 * Validates and sanitises the JSON schema returned by the LLM.
 * Throws a descriptive Error if the schema is structurally invalid.
 * @param {unknown} raw - The parsed JSON object from the LLM.
 * @returns {Object} - A clean, validated schema object.
 */
export function validateSchema(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Invalid schema: expected a JSON object.');
  }

  if (typeof raw.formTitle !== 'string' || !raw.formTitle.trim()) {
    throw new Error('Invalid schema: missing or empty "formTitle".');
  }

  if (!Array.isArray(raw.fields) || raw.fields.length === 0) {
    throw new Error('Invalid schema: "fields" must be a non-empty array.');
  }

  const seenIds = new Set();

  const cleanFields = raw.fields.map((field, idx) => {
    if (!field || typeof field !== 'object') {
      throw new Error(`Field at index ${idx} is not an object.`);
    }

    // id
    const id = typeof field.id === 'string' && field.id.trim()
      ? field.id.trim().replace(/[^a-z0-9_]/gi, '_').toLowerCase()
      : `field_${idx}`;

    if (seenIds.has(id)) {
      throw new Error(`Duplicate field id: "${id}".`);
    }
    seenIds.add(id);

    // label
    const label = typeof field.label === 'string' && field.label.trim()
      ? field.label.trim()
      : `Field ${idx + 1}`;

    // type — default to 'text' if unknown
    const type = ALLOWED_TYPES.has(field.type) ? field.type : 'text';

    // placeholder — sanitise: only allow safe strings (no HTML tags)
    const placeholder = typeof field.placeholder === 'string'
      ? field.placeholder.replace(/<[^>]*>/g, '').slice(0, 200)
      : '';

    // required
    const required = field.required === true;

    // metaTag
    const metaTag = typeof field.metaTag === 'string' && field.metaTag.trim()
      ? field.metaTag.trim().replace(/[^a-z0-9_]/gi, '_').toLowerCase()
      : id;

    // options (only for select/radio/checkbox)
    let options = undefined;
    if (['select', 'radio', 'checkbox'].includes(type)) {
      options = Array.isArray(field.options) && field.options.length > 0
        ? field.options
            .filter((o) => typeof o === 'string')
            .map((o) => o.replace(/<[^>]*>/g, '').slice(0, 100))
        : ['Option 1', 'Option 2'];
    }

    return { id, label, type, placeholder, required, metaTag, ...(options ? { options } : {}) };
  });

  return {
    formTitle: raw.formTitle.trim().replace(/<[^>]*>/g, '').slice(0, 200),
    formDescription: typeof raw.formDescription === 'string'
      ? raw.formDescription.trim().replace(/<[^>]*>/g, '').slice(0, 500)
      : '',
    submitLabel: typeof raw.submitLabel === 'string' && raw.submitLabel.trim()
      ? raw.submitLabel.trim().replace(/<[^>]*>/g, '').slice(0, 100)
      : 'Submit',
    fields: cleanFields,
  };
}
