import React from 'react';
import { ProgressOverview, CategoryRadar, WeeklySummary, MonthlySummary, GanttChart } from './StatCharts';
import { usePlanner } from '../../context/PlannerContext';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ArrowRight, CheckCircle2, RotateCw, CloudOff, CloudCog } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import WelcomeScreen from './WelcomeScreen';

const SyncIndicator = ({ status }) => {
    // idle 상태에서도 표시

    let icon, text, color;
    switch (status) {
        case 'saving':
            icon = <RotateCw size={14} className="spin" />;
            text = "저장 중...";
            color = "#a0a0b0";
            break;
        case 'saved':
            icon = <CheckCircle2 size={14} />;
            text = "저장 완료";
            color = "#4cc9f0";
            break;
        case 'error':
            icon = <CloudOff size={14} />;
            text = "저장 실패";
            color = "#ff4d4d";
            break;
        case 'idle':
        default:
            // Always show "Saved" state when idle to reassure user
            icon = <CloudCog size={14} />;
            text = "동기화 완료";
            color = "rgba(255, 255, 255, 0.5)"; // Dimmer for idle
            break;
    }

    return (
        <AnimatePresence>
            <motion.div
                key={status} // Key change triggers animation
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    background: 'rgba(30, 30, 40, 0.8)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px',
                    padding: '8px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.8rem',
                    color: color,
                    zIndex: 1000,
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
            >
                {icon}
                <span>{text}</span>
            </motion.div>
        </AnimatePresence>
    );
};

const TodayOverview = ({ dailyHabits, setActiveTab }) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const todayCount = (dailyHabits[today] || []).length;
    const displayDate = format(new Date(), 'M월 d일 (eee)', { locale: ko });

    return (
        <div className="glass-card" style={{ padding: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', background: 'linear-gradient(135deg, rgba(123, 44, 191, 0.1), rgba(58, 134, 255, 0.1))' }}>
            <div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '5px' }}>📅 {displayDate}</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    오늘 완료한 루틴: <span style={{ color: 'var(--color-secondary)', fontWeight: 'bold', fontSize: '1.2rem' }}>{todayCount}</span>개
                </p>
            </div>
            <button
                onClick={() => setActiveTab('daily')}
                className="btn-primary"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px' }}
            >
                기록하러 가기 <ArrowRight size={18} />
            </button>
        </div>
    );
};

const Dashboard = ({ setActiveTab }) => {
    const { goals, dailyHabits, streak, syncStatus, plannerTitle, user } = usePlanner();

    if (!user) {
        return <WelcomeScreen />;
    }

    // Calculate total progress
    const totalTasks = goals.reduce((acc, g) => acc + g.tasks.length, 0);
    const completedTasks = goals.reduce((acc, g) => acc + g.tasks.filter(t => t.completed).length, 0);
    const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Calculate D-Day (Closest deadline)
    const closestGoal = goals
        .map(g => ({ ...g, diff: new Date(g.deadline) - new Date() }))
        .filter(g => g.diff > 0)
        .sort((a, b) => a.diff - b.diff)[0];

    const dDay = closestGoal ? Math.ceil(closestGoal.diff / (1000 * 60 * 60 * 24)) : 0;

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            {/* Top Banner: D-Day & Streak */}
            <div className="responsive-row" style={{ marginBottom: '20px', gap: '15px' }}>
                <div className="glass-card" style={{ flex: 1, padding: '20px', background: 'linear-gradient(135deg, rgba(247, 37, 133, 0.1), rgba(123, 44, 191, 0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)', marginBottom: '5px' }}>{closestGoal ? closestGoal.title : '모든 목표 달성!'}</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white' }}>
                        {closestGoal ? `D-${dDay}` : '🎉'}
                    </div>
                </div>
                <div className="glass-card" style={{ flex: 1, padding: '20px', background: 'linear-gradient(135deg, rgba(255, 158, 0, 0.1), rgba(240, 240, 0, 0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                    <div style={{ fontSize: '0.9rem', color: '#ffbd00', marginBottom: '5px' }}>현재 연속 달성</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ffbd00' }}>
                        🔥 {streak}일
                    </div>
                </div>
            </div>

            <TodayOverview dailyHabits={dailyHabits} setActiveTab={setActiveTab} />

            <SyncIndicator status={syncStatus} />


            <div className="responsive-row" style={{ marginBottom: '30px' }}>
                <div style={{ flex: 2 }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{plannerTitle}</h2>
                    <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', overflow: 'hidden' }}>
                        <div style={{ width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))', transition: 'width 1s ease-in-out', borderRadius: '6px' }}></div>
                    </div>
                    <p style={{ marginTop: '8px', textAlign: 'right', color: 'var(--color-accent)', fontWeight: 'bold' }}>{percent}% 완료</p>
                </div>
                <div style={{ flex: 1 }}>
                    <MonthlySummary dailyHabits={dailyHabits} />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <WeeklySummary dailyHabits={dailyHabits} />
                <ProgressOverview />
                <CategoryRadar />
                <GanttChart />
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .spin {
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
