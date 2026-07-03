# 🌿 EcoLogic — Think. Sort. Thrive!

A fun, interactive drag-and-drop nature learning game where players match animals to their food, plants to their regions, and arrange food chains. Built with React and Vite.

![EcoLogic Screenshot](./public/screenshot.png)

## 🎮 How to Play

- **Level 1 — Animal Feed:** Drag each animal to the food it eats
- **Level 2 — Plant & Place:** Drag each plant to the region where it grows
- **Level 3 — Food Chain:** Arrange nature in the correct food chain order *(unlocked after completing Level 2)*

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool (fast dev server)
- **CSS Custom Properties** — Game theming
- **LocalStorage** — Save progress and scores in the browser

## 🚀 Run Locally

**Requirements:** Node.js 18 or higher

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ecologic.git
cd ecologic

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# (Edit .env if you have an API key for the hint feature)

# 4. Start the development server
npm run dev

# Open http://localhost:5173 in your browser
```

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in your values. **Never commit your `.env` file.**

| Variable | Description |
|---|---|
| `VITE_ANTHROPIC_API_KEY` | (Optional) For the AI Hint feature in Phase 2 |

## 📦 Build for Production

```bash
npm run build
# Output goes to the /dist folder
```

## 🌐 Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
# Follow the prompts — you get a live URL in under 2 minutes
```

## 📁 Project Structure

```
ecologic/
├── public/           # Static assets (favicon, images)
├── src/
│   ├── components/   # Reusable UI pieces
│   ├── data/         # Game data (animals, plants, chains)
│   ├── pages/        # Full page components
│   ├── utils/        # Helper functions (storage, scoring)
│   ├── App.jsx       # Root component
│   └── main.jsx      # React entry point
├── .env.example      # Safe env template (commit this)
├── .gitignore        # Keeps secrets and node_modules off GitHub
├── LICENSE           # MIT License
└── README.md         # This file
```

## 🪪 License

MIT — see [LICENSE](./LICENSE) for details.
