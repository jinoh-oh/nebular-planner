import React, { useState } from 'react';
import { usePlanner } from '../../context/PlannerContext';
import { format, addDays, subDays } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, CheckSquare, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';



const DailyLog = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const formattedDate = format(selectedDate, 'yyyy-MM-dd');
    const displayDate = format(selectedDate, 'M월 d일 (eee)', { locale: ko });

    const { dailyHabits, toggleHabit, habits } = usePlanner(); // Get habits from context
    const todaysHabits = dailyHabits[formattedDate] || [];

    const handlePrevDay = () => setSelectedDate(prev => subDays(prev, 1));
    const handleNextDay = () => setSelectedDate(prev => addDays(prev, 1));

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="glass-card" style={{ padding: '20px', marginBottom: '30px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <button onClick={handlePrevDay} className="glass-card" style={{ padding: '8px', cursor: 'pointer', color: 'white' }}>
                        <ChevronLeft />
                    </button>
                    <h2 style={{ fontSize: '1.5rem' }}>{displayDate}</h2>
                    <button onClick={handleNextDay} className="glass-card" style={{ padding: '8px', cursor: 'pointer', color: 'white' }}>
                        <ChevronRight />
                    </button>
                </div>
                <p style={{ color: 'var(--color-text-muted)' }}>오늘의 루틴을 체크하세요 ✨</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <AnimatePresence mode="wait">
                    {habits.map(habit => {
                        const isCompleted = todaysHabits.includes(habit.id);
                        return (
                            <motion.div
                                key={habit.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                                className="glass-card"
                                style={{
                                    padding: '15px 20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between', // Changed to separate check and link
                                    gap: '15px',
                                    background: isCompleted ? 'rgba(123, 44, 191, 0.2)' : 'var(--glass-bg)',
                                    borderColor: isCompleted ? 'var(--color-primary)' : 'var(--glass-border)'
                                }}
                            >
                                <div
                                    onClick={() => toggleHabit(formattedDate, habit.id)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '15px', cursor: 'pointer', flex: 1 }}
                                >
                                    {isCompleted ?
                                        <CheckSquare color="var(--color-accent)" size={24} /> :
                                        <Square color="#555" size={24} />
                                    }
                                    <span style={{
                                        fontSize: '1.1rem',
                                        color: isCompleted ? 'white' : 'var(--color-text-muted)',
                                        textDecoration: isCompleted ? 'line-through' : 'none',
                                        textDecorationColor: 'var(--color-accent)'
                                    }}>
                                        {habit.text}
                                    </span>
                                </div>

                                {habit.link && (
                                    <a
                                        href={habit.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()} // Prevent toggling when clicking link
                                        style={{
                                            padding: '8px 12px',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.1)',
                                            color: 'var(--color-secondary)',
                                            fontSize: '0.9rem',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '5px'
                                        }}
                                    >
                                        Go ↗
                                    </a>
                                )}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default DailyLog;
