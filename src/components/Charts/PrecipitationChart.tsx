import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { HourlyWeather } from '../../types/weather';
import { format, fromUnixTime } from 'date-fns';

interface PrecipitationChartProps {
  data: HourlyWeather[];
  title?: string;
}

export const PrecipitationChart: React.FC<PrecipitationChartProps> = ({ data, title = 'Precipitation Probability' }) => {
  const chartData = data.slice(0, 24).map((hour) => {
    const date = fromUnixTime(hour.dt);
    const probability = Math.round((hour.pop || 0) * 100);
    return {
      time: format(date, 'ha'),
      fullTime: format(date, 'EEE, MMM d, h:mm a'),
      probability,
    };
  });

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div style={{ background: 'rgba(15, 39, 68, 0.95)', backdropFilter: 'blur(10px)', padding: '0.875rem 1rem', borderRadius: '10px', border: '1px solid rgba(107, 155, 212, 0.3)', boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}>
          <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#fff', marginBottom: '0.5rem' }}>{d.fullTime}</p>
          <p style={{ fontSize: '0.875rem', color: '#3b82f6' }}>Precipitation: <span style={{ fontWeight: 600 }}>{d.probability}%</span></p>
        </div>
      );
    }
    return null;
  };

  // Get bar color based on probability
  const getBarColor = (probability: number) => {
    if (probability >= 70) return '#3b82f6';
    if (probability >= 40) return '#60a5fa';
    if (probability > 0) return '#93c5fd';
    return 'rgba(107, 155, 212, 0.2)';
  };

  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid var(--border-primary)' }}>
      <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>{title}</h3>
      <div style={{ height: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 155, 212, 0.1)" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} interval={2} />
            <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(107, 155, 212, 0.1)' }} />
            <Bar dataKey="probability" radius={[4, 4, 0, 0]} maxBarSize={30}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.probability)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PrecipitationChart;