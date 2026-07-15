# FormCraft AI — Dynamic Form Generator (Generative UI)

A "Generative UI" tool where a user (like a marketing manager) simply types a natural language description of what they need, and a fully functional form appears instantly.

## 🚀 Features

- **Natural Language to Form**: Describe your form in plain English (e.g., *"I need a registration form for a doctors' conference with Name, Medical License Number, and Dietary Restrictions"*).
- **Dynamic & Safe Rendering**: Uses Gemini AI to generate a strict JSON schema, which is then mapped to React components. **Zero use of `dangerouslySetInnerHTML`** or `eval` for complete security against XSS.
- **Smart Data Tagging**: Automatically maps form inputs to relevant keywords/meta-tags.
- **Modern UI**: Clean, professional design built with Tailwind CSS.
- **Instant Preview & Submission**: Fill out the dynamically generated form and instantly view the tagged JSON output upon submission.

## 🛠 Tech Stack

- **Frontend Framework**: [React 18](https://react.dev/) powered by [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **AI Integration**: [Google Gemini API](https://aistudio.google.com/) (`gemini-2.0-flash` model)

## 💻 Getting Started (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/bitHead22/dynamicForm.git
cd dynamicForm
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure your API Key
1. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Create a `.env` file in the root of the project:
   ```bash
   cp .env.example .env
   ```
3. Add your key to the `.env` file:
   ```env
   VITE_GEMINI_API_KEY=AIzaSyYourRealKeyHere
   ```

### 4. Start the development server
```bash
npm run dev
```
The app will be available at `http://localhost:5173/`.

## 🧪 Example Prompts to Try

- *"I need a registration form for a doctors' conference with Name, Medical License Number, and Dietary Restrictions"*
- *"I need a registration form for a Fintech conference with Name, Mobile number, and their business pain points"*
- *"Create a job application form for a software engineer role with Name, Email, Years of Experience, Tech Stack, and LinkedIn URL"*

## 📝 Design Decisions & Constraints

- **No Backend/Database**: As per requirements, this is a lightweight local demo. Form submissions are logged directly to the UI as a tagged JSON payload rather than saved to a database.
- **Graceful Error Handling**: Incomplete or confusing prompts are handled gracefully, asking the user to rephrase rather than crashing the application.

---
*Built as a Generative UI implementation task.*
