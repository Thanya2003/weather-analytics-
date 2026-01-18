import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import type { HourlyWeather } from '../../types/weather';
import { formatHour, getWindDirection } from '../../utils/formatters';

interface WindChartProps {
  data: HourlyWeather[];
  title?: string;
}

export const WindChart: React.FC<WindChartProps> = ({ data, title = 'Wind Speed' }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);

  const chartData = data.slice(0, 24).map((hour) => ({
    time: formatHour(hour.dt),
    speed: temperatureUnit === 'fahrenheit' ? Math.round(hour.wind_speed * 2.237) : Math.round(hour.wind_speed * 3.6),
    direction: getWindDirection(hour.wind_deg),
  }));

  const unit = temperatureUnit === 'fahrenheit' ? 'mph' : 'km/h';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', boxShadow: 'var(--shadow-lg)' }}>
          <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{label}</p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--accent-purple)' }}>Speed: {payload[0].value} {unit}</p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>Direction: {payload[0].payload.direction}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid var(--border-primary)' }}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>{title}</h3>
      <div style={{ height: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 155, 212, 0.1)" />
            <XAxis dataKey="time" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="speed" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7', strokeWidth: 0, r: 3 }} activeDot={{ r: 5, fill: '#a855f7' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};