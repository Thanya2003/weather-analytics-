# Weather Analytics Dashboard - Detailed Documentation

### **DOCUMENTED BY THANYA**

---

## **Project Overview**

This project is a comprehensive **Weather Analytics Dashboard** built with modern web technologies. It provides real-time weather monitoring, detailed forecasting, and analytics for cities worldwide. The application is designed with a "mobile-first" approach but offers a premium, responsive experience across all device sizes (Desktop, Tablet, Mobile).

---

## **Key Features & Functionalities**

### **1. Foundation & Core Architecture**
*   **Tech Stack**: Built using **React 19**, **Vite**, **TypeScript**, and **Redux Toolkit**.
*   **Project Structure**: Modular architecture separating `components`, `hooks`, `services`, `store`, `utils`, and `types` for maintainability.
*   **API Integration**:
    *   **OpenWeatherMap API**: Utilizes One Call API 3.0 (with 2.5 fallback) for high-precision weather data.
    *   **Axios Interceptors**: Global error handling, request logging, and unified response management.
    *   **Environment Variables**: Secure API key management via `.env`.

### **2. Dashboard & Navigation**
*   **Default Cities**: Pre-configured with **8 global cities** (London, New York, Tokyo, Bangalore, Sydney, Dubai, Paris, Singapore) for instant value.
*   **City Cards**:
    *   Visual summary cards showing Temperature, Icon, Weather Description, Humidity, Wind, and Visibility.
    *   "Live" / "Data Freshness" indicators to show how recent the data is.
*   **Search Functionality**:
    *   **Global Search Bar**: Accessible via header (shortcut 'K' supported).
    *   **Autocomplete API**: Real-time city suggestions as you type.
    *   **Duplicate Prevention**: Smart logic to prevent adding existing cities.
*   **Sidebar Navigation**:
    *   **Collapsible Drawer**: Smoothly animates in/out on both Mobile and Desktop (via Hamburger menu).
    *   **Quick Stats**: Displays count of Favorite and Default cities.
    *   **Active Link Highlighting**: Visual cues for current view.

### **3. Detailed Weather View**
*   **Extended Forecast**:
    *   **8-Day Daily Forecast**: Extended range (up from standard 7) showing High/Low temps and weather icons.
    *   **Visual Layout**: Forecast cards dynamically fill available width for a polished look.
*   **Real-time Analytics**:
    *   **Current Conditions**: Large temperature display, wind compass, and detailed text.
    *   **Key Metrics**: Humidity, Pressure, Visibility, UV Index (with risk levels), and "Feels Like" temp.
*   **Interactive Charts** (Powered by Recharts):
    *   **Temperature Trend**: Smooth area chart showing hourly temperature progression with drag/pan support.
    *   **Precipitation**: Bar chart likelihood.
    *   **Wind Conditions**: Line metrics for speed and gusts.
*   **Data Freshness & Integrity**:
    *   **Status Indicators**: Color-coded badges (Green/Live, Yellow/Stale, Red/Old) showing exact "Updated X time ago".
    *   **Manual Refresh**: Ability to force-reload data for the specific city via interactive badge.
    *   **Visual Warnings**: Yellow/Red indicators for stale data.

### **4. User Experience (UX) Enhancements**
*   **Favorites System**:
    *   **Star/Unstar**: One-click toggling of favorite cities.
    *   **Persistence**: Favorites saved to `LocalStorage` to persist across sessions (Supabase types present for future hybrid sync).
*   **Customization**:
    *   **Temperature Units**: Toggle between **Celsius (°C)** and **Fahrenheit (°F)** globally.
    *   **Dark Mode**: Deep Navy Blue theme (`--bg-primary`, `--text-primary` custom variables) for reduced eye strain and premium aesthetic.
*   **Responsiveness**:
    *   **Adaptive Layouts**: Grid systems that auto-scale columns (`minmax`) based on screen width.
    *   **Mobile Optimizations**: Compact headers, touch-friendly touch targets, and hidden/collapsible elements.

### **5. Performance & Optimization**
*   **Smart Caching**:
    *   **In-Memory Cache**: Reduces API calls by serving recent data (<60s old) instantly (`cacheService.ts`).
    *   **Background Refresh**: Auto-refreshes data every 60 seconds (configurable) to keep dashboard live.
*   **Loading States**:
    *   **Skeleton Screens**: Shimmer effects during data fetching for perceived performance.
    *   **Rate Limit Handling**: Graceful degradation and user warnings ("Rate Limit Exceeded - Retry in Xs") when API limits are hit.
*   **Code Splitting**: Optimized build using Vite for fast load times.

---

## **Technical Stack**

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19** | UI Component architecture |
| **Build Tool** | **Vite** | Fast HMR and optimized production build |
| **Language** | **TypeScript** | Type safety and improved developer experience |
| **State Management** | **Redux Toolkit** | Global state (Temperature unit, Favorites, Weather data) |
| **Formatting** | **Date-fns** | robust date/time manipulation |
| **Charts** | **Recharts** | Responsive, interactive data visualization |
| **Animations** | **Framer Motion** | Smooth transitions (Page loads, Sidebar, Lists) |
| **Icons** | **Lucide React** | Modern, consistent SVG iconography |
| **Styling** | **CSS Modules / Custom Props** | Maintainable, variable-based theming (Dark mode first) |
| **Data Fetching** | **Axios** | HTTP requests with interceptors |

---

## **Setup & Installation**

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/yourusername/weather-app.git
    cd weather-app
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    Create a `.env` file in the root directory:
    ```env
    VITE_WEATHER_API_KEY=your_openweathermap_api_key
    ```
    *Get your API key from [OpenWeatherMap](https://openweathermap.org/api).*

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Build for Production**
    ```bash
    npm run build
    ```

---

## **Author Info**

**Name**: [Your Name Here]
**Role**: Frontend Developer / UI Engineer
**GitHub**: [https://github.com/your-github-profile](https://github.com/your-github-profile)
**Live Demo**: [https://your-hosted-weather-app.com](https://your-hosted-weather-app.com)

---

*Documentation generated on 2026-01-18.*
