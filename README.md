# Lavanya R | Interactive Portfolio Template

This is a premium, glassmorphic interactive developer portfolio template built with **React** and **Vite**. It is designed with dark/light mode toggles, color themes, live configuration, a command-line terminal simulation, and dynamic integration with GitHub's repositories API.

## 📂 Project Location
The codebase has been initialized and compiled successfully at:
`/home/mathew/.gemini/antigravity/scratch/lavanya-portfolio`

*Recommendation: Set this directory as your active workspace in your editor to make editing easier.*

---

## 🚀 Quick Start

1. **Navigate to the project directory:**
   ```bash
   cd /home/mathew/.gemini/antigravity/scratch/lavanya-portfolio
   ```

2. **Install dependencies (already pre-installed during scaffold):**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   *The application will start running at `http://localhost:5173`.*

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🛠️ How to Customize Details (Template Guide)

This portfolio is built with a flexible config system. You can update your details in two ways:

### Method 1: The Live visual Editor (Recommended)
1. Open the running portfolio in your browser (`http://localhost:5173`).
2. Click the **Gear icon (Settings)** in the top-right corner to open the **Live Template Editor** drawer.
3. Edit your name, title, bio, social URLs, and choose your favorite color theme.
4. The drawer will automatically generate your updated configuration object in the text area at the bottom.
5. Click **"Copy Config Data JSON"** to copy it.
6. Open `src/portfolioConfig.js` in your editor and paste the copied JSON block to overwrite the default exports.

### Method 2: Direct File Editing
Open [src/portfolioConfig.js](file:///home/mathew/.gemini/antigravity/scratch/lavanya-portfolio/src/portfolioConfig.js) directly in your editor and modify the objects.

---

## 🧱 Key Components
- **`src/portfolioConfig.js`**: Holds the default editable configuration (personal info, skill stats, work history, themes).
- **`src/App.jsx`**: Handles core layout, GitHub API fetching (automatically fetches repositories based on the GitHub link specified in the config), interactive console shell logic, and state.
- **`src/index.css` & `src/App.css`**: Premium styling, HSL tailormade colors, blur-orb layouts, keyframe animation loops, and light/dark theme overrides.
