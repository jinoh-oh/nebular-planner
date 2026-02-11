import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    LineChart, Line, CartesianGrid
} from 'recharts';
import { usePlanner } from '../../context/PlannerContext';

export const ProgressOverview = () => {
    const { goals } = usePlanner();

    const data = goals.map(g => ({
        name: g.category,
        progress: g.progress,
        fullMark: 100
    }));

    return (
        <div className="glass-card" style={{ padding: '20px', height: '300px' }}>
            <h3 style={{ marginBottom: '15px' }}>📌 카테고리별 진행률</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
                    <XAxis dataKey="name" stroke="#a0a0b0" interval={0} fontSize={12} dy={10} />
                    <YAxis stroke="#a0a0b0" />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f1026', borderColor: '#7b2cbf', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="progress" fill="#3a86ff" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export const CategoryRadar = () => {
    const { goals } = usePlanner();

    // Normalize data for Radar
    const data = goals.map(g => ({
        subject: g.category,
        A: g.progress,
        fullMark: 100
    }));

    return (
        <div className="glass-card" style={{ padding: '20px', height: '300px' }}>
            <h3 style={{ marginBottom: '15px' }}>🕸️ 밸런스 분석</h3>
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="#a0a0b0" opacity={0.3} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#a0a0b0' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Progress" dataKey="A" stroke="#7b2cbf" fill="#7b2cbf" fillOpacity={0.6} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f1026', borderColor: '#7b2cbf', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export const GanttChart = () => {
    const { goals } = usePlanner();

    return (
        <div className="glass-card" style={{ padding: '20px', height: '300px', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '20px' }}>📊 목표 로드맵 (Gantt)</h3>

            {goals.length === 0 ? (
                <p style={{ color: '#a0a0b0' }}>등록된 목표가 없습니다.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {goals.map(goal => {
                        const dDay = goal.deadline ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24)) : null;

                        return (
                            <div key={goal.id}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                    <span style={{ fontWeight: 'bold' }}>{goal.title}</span>
                                    {dDay !== null && (
                                        <span style={{ fontSize: '0.8rem', color: dDay < 0 ? '#ff4d4d' : '#4cc9f0' }}>
                                            {dDay < 0 ? `D+${Math.abs(dDay)}` : `D-${dDay}`}
                                        </span>
                                    )}
                                </div>
                                <div style={{
                                    width: '100%',
                                    height: '25px',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    borderRadius: '12px',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${goal.progress}%`,
                                        height: '100%',
                                        background: 'linear-gradient(90deg, #7b2cbf, #f72585)',
                                        borderRadius: '12px',
                                        transition: 'width 0.5s ease-in-out',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'flex-end',
                                        paddingRight: '10px'
                                    }}>
                                        {goal.progress > 10 && (
                                            <span style={{ fontSize: '0.75rem', color: '#fff', fontWeight: 'bold' }}>
                                                {goal.progress}%
                                            </span>
                                        )}
                                    </div>
                                    {goal.progress <= 10 && (
                                        <span style={{
                                            position: 'absolute',
                                            left: '10px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '0.75rem',
                                            color: '#fff',
                                            fontWeight: 'bold'
                                        }}>
                                            {goal.progress}%
                                        </span>
                                    )}
                                </div>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '0.75rem',
                                    color: '#a0a0b0',
                                    marginTop: '3px'
                                }}>
                                    <span>Today</span>
                                    <span>{goal.deadline || 'No Deadline'}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export const WeeklySummary = ({ dailyHabits }) => {
    // Generate last 7 days data
    const data = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const dateStr = d.toISOString().split('T')[0];
        return {
            name: `${d.getMonth() + 1}/${d.getDate()}`,
            count: (dailyHabits[dateStr] || []).length
        };
    });

    return (
        <div className="glass-card" style={{ padding: '20px', height: '300px' }}>
            <h3 style={{ marginBottom: '15px' }}>📅 주간 습관 기록</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 40 }}>
                    <XAxis dataKey="name" stroke="#a0a0b0" fontSize={12} dy={10} />
                    <YAxis stroke="#a0a0b0" allowDecimals={false} />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: '#0f1026', borderColor: '#7b2cbf', color: '#fff' }}
                    />
                    <Bar dataKey="count" fill="#4cc9f0" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export const MonthlySummary = ({ dailyHabits }) => {
    const currentMonth = new Date().toISOString().slice(0, 7); // "2024-02"

    const totalHabits = Object.keys(dailyHabits)
        .filter(date => date.startsWith(currentMonth))
        .reduce((acc, date) => acc + dailyHabits[date].length, 0);

    return (
        <div className="glass-card" style={{ padding: '20px', height: '150px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '10px', fontSize: '1rem', color: '#a0a0b0' }}>이번 달 누적 습관</h3>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#f72585' }}>
                {totalHabits}
                <span style={{ fontSize: '1rem', color: '#a0a0b0', marginLeft: '5px' }}>회</span>
            </div>
        </div>
    );
};
