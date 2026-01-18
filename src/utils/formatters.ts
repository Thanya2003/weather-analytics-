export const formatTemperature = (temp: number, unit: 'celsius' | 'fahrenheit' = 'celsius', showUnit: boolean = true): string => {
  const converted = unit === 'fahrenheit' ? (temp * 9/5) + 32 : temp;
  const rounded = Math.round(converted);
  return showUnit ? `${rounded}°${unit === 'fahrenheit' ? 'F' : 'C'}` : `${rounded}`;
};

export const formatWindSpeed = (speed: number, unit: 'celsius' | 'fahrenheit' = 'celsius'): string => {
  const converted = unit === 'fahrenheit' ? speed * 2.237 : speed * 3.6;
  return `${Math.round(converted)} ${unit === 'fahrenheit' ? 'mph' : 'km/h'}`;
};

export const formatHumidity = (humidity: number): string => {
  return `${humidity}%`;
};

export const formatPressure = (pressure: number): string => {
  return `${pressure} hPa`;
};

export const formatUVIndex = (uvi: number): { value: string; level: string; color: string } => {
  let level: string;
  let color: string;
  if (uvi <= 2) { level = 'Low'; color = 'green'; }
  else if (uvi <= 5) { level = 'Moderate'; color = 'yellow'; }
  else if (uvi <= 7) { level = 'High'; color = 'orange'; }
  else if (uvi <= 10) { level = 'Very High'; color = 'red'; }
  else { level = 'Extreme'; color = 'purple'; }
  return { value: uvi.toFixed(1), level, color };
};

export const formatWeatherDescription = (description: string): string => {
  return description.charAt(0).toUpperCase() + description.slice(1);
};

export const formatHour = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatDay = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString([], { weekday: 'short' });
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatShortDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString();
};

export const getWindDirection = (deg: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return directions[Math.round(deg / 22.5) % 16];
};

export const generateCityId = (name: string, country: string, lat: number, lon: number): string => {
  return `${name.toLowerCase().replace(/\s+/g, '-')}-${country.toLowerCase()}-${lat.toFixed(4)}-${lon.toFixed(4)}`;
};

export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp * 1000;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};