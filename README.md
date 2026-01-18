# Weather App

A beautiful, modern weather dashboard built with React, TypeScript, and Vite. View real-time weather data for multiple cities, search for new locations, and save your favorites.

## Features

- 🌡️ Real-time weather data for multiple cities
- 🔍 Search for cities worldwide
- ⭐ Save favorite cities
- 📊 Detailed weather charts and forecasts
- 🎨 Beautiful, responsive UI with animations
- ⚙️ Customizable settings (temperature units, auto-refresh)

## Setup

### Prerequisites

- Node.js 18+ and npm
- OpenWeatherMap API key (free tier available)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Add your OpenWeatherMap API key to `.env`:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

   Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

5. (Optional) Add Supabase credentials for authentication features:
```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Running the App

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Getting Your API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key
5. Paste it in your `.env` file as `VITE_WEATHER_API_KEY`

The free tier includes:
- 1,000 calls per day
- Current weather data
- 5-day forecast
- Geocoding API

## Troubleshooting

### 401 Unauthorized Errors

If you see `401 (Unauthorized)` errors in the console, it means your API key is missing or invalid:

1. Make sure you created a `.env` file in the root directory
2. Verify the API key is correctly set: `VITE_WEATHER_API_KEY=your_key_here`
3. Restart the development server after adding/changing the `.env` file
4. Check that your API key is valid in the OpenWeatherMap dashboard

### API Rate Limits

The free tier has a limit of 1,000 calls per day. If you hit the limit, wait 24 hours or upgrade your plan.

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
