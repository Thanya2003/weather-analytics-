import React, { useState, useRef, useCallback, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, CalendarDays, CalendarRange, X } from 'lucide-react';
import type { RootState } from '../../store/store';
import type { HourlyWeather, DailyWeather } from '../../types/weather';
import { formatTemperature } from '../../utils/formatters';
import { format, fromUnixTime, addDays, isToday, startOfDay, endOfDay } from 'date-fns';

interface TemperatureChartProps {
  data: HourlyWeather[];
  dailyData?: DailyWeather[];
  title?: string;
}

type ViewMode = 'hourly' | 'daily';
type ActivePreset = 'today' | 'next24h' | 'next48h' | '3days' | '7days' | 'custom' | null;

interface DateRange {
  start: Date;
  end: Date;
}

interface ChartDataPoint {
  index: number;
  time: string;
  fullTime: string;
  day: string;
  date: string;
  temp: number;
  feelsLike: number;
  timestamp: number;
  isNow?: boolean;
  isToday?: boolean;
  humidity: number;
  windSpeed: number;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ data, dailyData = [], title = 'Temperature Trend' }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  
  const [viewMode, setViewMode] = useState<ViewMode>('hourly');
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: 24 });
  const [showDateRangePicker, setShowDateRangePicker] = useState(false);
  const [activePreset, setActivePreset] = useState<ActivePreset>('next24h');
  const [dateRange, setDateRange] = useState<DateRange>({ start: new Date(), end: addDays(new Date(), 2) });
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  const chartData = useMemo((): ChartDataPoint[] => {
    if (viewMode === 'hourly') {
      return data.slice(0, 48).map((hour, index) => {
        const date = fromUnixTime(hour.dt);
        return {
          index, time: format(date, 'HH:mm'), fullTime: format(date, 'EEE, MMM d, HH:mm'),
          day: format(date, 'EEE'), date: format(date, 'MMM d'), temp: Math.round(hour.temp),
          feelsLike: Math.round(hour.feels_like), timestamp: hour.dt, isNow: index === 0,
          humidity: hour.humidity, windSpeed: Math.round(hour.wind_speed * 3.6),
        };
      });
    } else if (dailyData.length > 0) {
      return dailyData.map((day, index) => {
        const date = fromUnixTime(day.dt);
        return {
          index, time: format(date, 'EEE'), fullTime: format(date, 'EEEE, MMM d'),
          day: format(date, 'EEE'), date: format(date, 'MMM d'),
          temp: Math.round((day.temp.max + day.temp.min) / 2),
          feelsLike: Math.round(day.feels_like.day), timestamp: day.dt, isToday: isToday(date),
          humidity: day.humidity, windSpeed: Math.round(day.wind_speed * 3.6),
        };
      });
    }
    return [];
  }, [data, dailyData, viewMode]);

  const visibleData = useMemo(() => {
    const adjustedStart = Math.max(0, visibleRange.start + Math.round(dragOffset / 30));
    const adjustedEnd = Math.min(chartData.length, visibleRange.end + Math.round(dragOffset / 30));
    return chartData.slice(adjustedStart, adjustedEnd);
  }, [chartData, visibleRange, dragOffset]);

  const applyPreset = useCallback((preset: ActivePreset, range: DateRange) => {
    setActivePreset(preset);
    setDateRange(range);
    
    const startTimestamp = Math.floor(range.start.getTime() / 1000);
    const endTimestamp = Math.floor(range.end.getTime() / 1000);
    
    let startIdx = chartData.findIndex(d => d.timestamp >= startTimestamp);
    let endIdx = chartData.findIndex(d => d.timestamp > endTimestamp);
    
    if (startIdx === -1) startIdx = 0;
    if (endIdx === -1) endIdx = chartData.length;
    
    setVisibleRange({ start: Math.max(0, startIdx), end: Math.min(chartData.length, endIdx) });
  }, [chartData]);

  const rangePresets: { id: ActivePreset; label: string; getValue: () => DateRange }[] = [
    { id: 'today', label: 'Today', getValue: () => ({ start: startOfDay(new Date()), end: endOfDay(new Date()) }) },
    { id: 'next24h', label: 'Next 24h', getValue: () => ({ start: new Date(), end: addDays(new Date(), 1) }) },
    { id: 'next48h', label: 'Next 48h', getValue: () => ({ start: new Date(), end: addDays(new Date(), 2) }) },
    { id: '3days', label: '3 Days', getValue: () => ({ start: new Date(), end: addDays(new Date(), 3) }) },
    { id: '7days', label: '7 Days', getValue: () => ({ start: new Date(), end: addDays(new Date(), 7) }) },
  ];

  const navigateLeft = useCallback(() => {
    setActivePreset(null);
    setVisibleRange(prev => ({ start: Math.max(0, prev.start - 6), end: Math.max(6, prev.end - 6) }));
  }, []);

  const navigateRight = useCallback(() => {
    setActivePreset(null);
    setVisibleRange(prev => ({ start: Math.min(chartData.length - 6, prev.start + 6), end: Math.min(chartData.length, prev.end + 6) }));
  }, [chartData.length]);

  const goToNow = useCallback(() => {
    setActivePreset('next24h');
    setVisibleRange({ start: 0, end: viewMode === 'hourly' ? 24 : 7 });
  }, [viewMode]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => { setIsDragging(true); setDragStart(e.clientX); }, []);
  const handleMouseMove = useCallback((e: React.MouseEvent) => { if (isDragging) setDragOffset(dragStart - e.clientX); }, [isDragging, dragStart]);
  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      const steps = Math.round(dragOffset / 30);
      if (steps !== 0) {
        setActivePreset(null);
        setVisibleRange(prev => ({
          start: Math.max(0, Math.min(chartData.length - 6, prev.start + steps)),
          end: Math.max(6, Math.min(chartData.length, prev.end + steps))
        }));
      }
      setDragOffset(0);
      setIsDragging(false);
    }
  }, [isDragging, dragOffset, chartData.length]);
  const handleMouseLeave = useCallback(() => { if (isDragging) handleMouseUp(); }, [isDragging, handleMouseUp]);
  const handleTouchStart = useCallback((e: React.TouchEvent) => { setIsDragging(true); setDragStart(e.touches[0].clientX); }, []);
  const handleTouchMove = useCallback((e: React.TouchEvent) => { if (isDragging) setDragOffset(dragStart - e.touches[0].clientX); }, [isDragging, dragStart]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div style={{ background: 'rgba(15, 39, 68, 0.95)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(107, 155, 212, 0.3)', boxShadow: '0 10px 40px rgba(0,0,0,0.4)', minWidth: '180px' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#fff', marginBottom: '0.75rem', borderBottom: '1px solid rgba(107, 155, 212, 0.2)', paddingBottom: '0.5rem' }}>{d.fullTime}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {payload.map((entry: any, i: number) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: entry.color }} />
                  <span style={{ fontSize: '0.8125rem', color: '#9ca3af' }}>{entry.name}:</span>
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: entry.color }}>{formatTemperature(entry.value, temperatureUnit)}</span>
              </div>
            ))}
            {d.humidity && <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(107, 155, 212, 0.2)' }}><span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Humidity:</span><span style={{ fontSize: '0.8125rem', color: '#9ca3af' }}>{d.humidity}%</span></div>}
            {d.windSpeed && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Wind:</span><span style={{ fontSize: '0.8125rem', color: '#9ca3af' }}>{d.windSpeed} km/h</span></div>}
          </div>
        </div>
      );
    }
    return null;
  };

  const getDateRangeLabel = () => {
    if (visibleData.length === 0) return '';
    const s = visibleData[0]?.date, e = visibleData[visibleData.length - 1]?.date;
    return s === e ? s : `${s} - ${e}`;
  };

  const currentDataPoint = visibleData.find(d => d.isNow || d.isToday);

  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid var(--border-primary)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{title}</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{getDateRangeLabel()} • Drag chart to navigate</p>
        </div>
        <div style={{ display: 'flex', background: 'rgba(107, 155, 212, 0.1)', borderRadius: '10px', padding: '4px', border: '1px solid var(--border-secondary)' }}>
          {([{ mode: 'hourly', icon: Clock, label: 'Hourly' }, { mode: 'daily', icon: CalendarDays, label: 'Daily' }] as const).map(({ mode, icon: Icon, label }) => (
            <button key={mode} onClick={() => { setViewMode(mode); setVisibleRange({ start: 0, end: mode === 'hourly' ? 24 : 7 }); setActivePreset('next24h'); }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 0.875rem', background: viewMode === mode ? 'var(--accent-gold)' : 'transparent', color: viewMode === mode ? 'var(--navy-900)' : 'var(--text-tertiary)', border: 'none', borderRadius: '8px', fontSize: '0.8125rem', fontWeight: viewMode === mode ? 600 : 400, cursor: 'pointer' }}>
              <Icon size={14} />{label}
            </button>
          ))}
        </div>
      </div>

      {/* Date Range Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', padding: '0.75rem 1rem', background: 'rgba(107, 155, 212, 0.05)', borderRadius: '12px', border: '1px solid var(--border-secondary)', flexWrap: 'wrap', gap: '0.75rem' }}>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={navigateLeft} disabled={visibleRange.start === 0}
          style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 0.75rem', background: visibleRange.start === 0 ? 'transparent' : 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: '8px', color: visibleRange.start === 0 ? 'var(--text-muted)' : 'var(--text-secondary)', cursor: visibleRange.start === 0 ? 'not-allowed' : 'pointer', fontSize: '0.8125rem', opacity: visibleRange.start === 0 ? 0.5 : 1 }}>
          <ChevronLeft size={16} />Earlier
        </motion.button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {rangePresets.map((preset) => (
            <button key={preset.id} onClick={() => applyPreset(preset.id, preset.getValue())}
              style={{
                padding: '0.5rem 0.875rem',
                background: activePreset === preset.id ? 'var(--accent-gold)' : 'var(--bg-card)',
                border: activePreset === preset.id ? '2px solid var(--accent-gold)' : '1px solid var(--border-primary)',
                borderRadius: '8px',
                color: activePreset === preset.id ? 'var(--navy-900)' : 'var(--text-secondary)',
                fontSize: '0.8125rem',
                fontWeight: activePreset === preset.id ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}>
              {preset.label}
            </button>
          ))}
          
          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowDateRangePicker(!showDateRangePicker)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 0.875rem',
                background: activePreset === 'custom' || showDateRangePicker ? 'var(--accent-gold)' : 'var(--bg-card)',
                border: activePreset === 'custom' || showDateRangePicker ? '2px solid var(--accent-gold)' : '1px solid var(--border-primary)',
                borderRadius: '8px',
                color: activePreset === 'custom' || showDateRangePicker ? 'var(--navy-900)' : 'var(--text-secondary)',
                fontSize: '0.8125rem',
                fontWeight: activePreset === 'custom' ? 600 : 400,
                cursor: 'pointer',
              }}>
              <CalendarRange size={14} />Custom
            </button>
            
            {showDateRangePicker && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 10 }} onClick={() => setShowDateRangePicker(false)} />
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '0.5rem', background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: '12px', padding: '1.25rem', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', zIndex: 20, minWidth: '300px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>Select Date Range</p>
                    <button onClick={() => setShowDateRangePicker(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.25rem' }}>
                      <X size={16} color="var(--text-muted)" />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.375rem', fontWeight: 500 }}>From Date</label>
                      <input type="date" value={format(dateRange.start, 'yyyy-MM-dd')} onChange={(e) => setDateRange(prev => ({ ...prev, start: new Date(e.target.value) }))}
                        style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-secondary)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '0.9375rem' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.375rem', fontWeight: 500 }}>To Date</label>
                      <input type="date" value={format(dateRange.end, 'yyyy-MM-dd')} onChange={(e) => setDateRange(prev => ({ ...prev, end: new Date(e.target.value) }))}
                        style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-secondary)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '0.9375rem' }} />
                    </div>
                    <button onClick={() => { applyPreset('custom', dateRange); setShowDateRangePicker(false); }}
                      style={{ width: '100%', padding: '0.875rem', background: 'linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-orange) 100%)', border: 'none', borderRadius: '8px', color: 'var(--navy-900)', fontSize: '0.9375rem', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem' }}>
                      Apply Range
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </div>

          <button onClick={goToNow}
            style={{ padding: '0.5rem 0.875rem', background: 'linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-orange) 100%)', border: 'none', borderRadius: '8px', color: 'var(--navy-900)', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer' }}>
            Now
          </button>
        </div>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={navigateRight} disabled={visibleRange.end >= chartData.length}
          style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 0.75rem', background: visibleRange.end >= chartData.length ? 'transparent' : 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: '8px', color: visibleRange.end >= chartData.length ? 'var(--text-muted)' : 'var(--text-secondary)', cursor: visibleRange.end >= chartData.length ? 'not-allowed' : 'pointer', fontSize: '0.8125rem', opacity: visibleRange.end >= chartData.length ? 0.5 : 1 }}>
          Later<ChevronRight size={16} />
        </motion.button>
      </div>

      {/* Chart */}
      <div ref={chartContainerRef} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseLeave} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleMouseUp}
        style={{ height: '320px', cursor: isDragging ? 'grabbing' : 'grab', userSelect: 'none', position: 'relative' }}>
        {isDragging && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(244, 185, 66, 0.9)', color: 'var(--navy-900)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.875rem', fontWeight: 600, zIndex: 10, pointerEvents: 'none' }}>{dragOffset > 0 ? '→ Future' : '← Past'}</div>}
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={visibleData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f4b942" stopOpacity={0.4} /><stop offset="95%" stopColor="#f4b942" stopOpacity={0} /></linearGradient>
              <linearGradient id="feelsGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f97316" stopOpacity={0.3} /><stop offset="95%" stopColor="#f97316" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(107, 155, 212, 0.1)" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} axisLine={{ stroke: 'var(--border-primary)' }} tickLine={false} tickFormatter={(v) => `${v}°`} domain={['dataMin - 2', 'dataMax + 2']} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '1rem' }} formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: '0.8125rem' }}>{value}</span>} />
            {currentDataPoint && <ReferenceLine x={currentDataPoint.time} stroke="var(--accent-gold)" strokeDasharray="5 5" strokeWidth={2} label={{ value: 'Now', position: 'top', fill: 'var(--accent-gold)', fontSize: 11, fontWeight: 600 }} />}
            <Area type="monotone" dataKey="temp" name="Temperature" stroke="#f4b942" strokeWidth={3} fill="url(#tempGrad)" dot={false} activeDot={{ r: 6, fill: '#f4b942', stroke: '#fff', strokeWidth: 2 }} />
            <Area type="monotone" dataKey="feelsLike" name="Feels Like" stroke="#f97316" strokeWidth={2} fill="url(#feelsGrad)" dot={false} activeDot={{ r: 5, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Progress */}
      <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <div style={{ flex: 1, height: '4px', background: 'rgba(107, 155, 212, 0.1)', borderRadius: '2px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: `${(visibleRange.start / chartData.length) * 100}%`, width: `${((visibleRange.end - visibleRange.start) / chartData.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-gold), var(--accent-orange))', borderRadius: '2px', transition: 'all 0.3s ease' }} />
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{visibleRange.end - visibleRange.start} of {chartData.length} {viewMode === 'hourly' ? 'hours' : 'days'}</span>
      </div>
    </div>
  );
};

export default TemperatureChart;