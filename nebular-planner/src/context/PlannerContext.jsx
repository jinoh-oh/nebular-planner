import React, { createContext, useContext, useState, useEffect } from 'react';
import { requestNotificationPermission, sendNotification } from '../services/NotificationService';
import { auth, loginWithGoogle, logout, saveUserData, getUserData } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

const PlannerContext = createContext();

export const usePlanner = () => useContext(PlannerContext);

const INITIAL_GOALS = []; // Start empty as requested

const INITIAL_HABITS = []; // Start empty as requested

export const PlannerProvider = ({ children }) => {
    // Auth State
    const isLoggingOut = React.useRef(false); // Ref to track logout state
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [goals, setGoals] = useState(() => {
        const saved = localStorage.getItem('nebular_goals');
        return saved ? JSON.parse(saved) : INITIAL_GOALS;
    });

    const [dailyHabits, setDailyHabits] = useState(() => {
        const saved = localStorage.getItem('nebular_habits');
        return saved ? JSON.parse(saved) : {};
    });

    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('nebular_custom_habits');
        return saved ? JSON.parse(saved) : INITIAL_HABITS;
    });

    const [reminderTime, setReminderTime] = useState(() => {
        return localStorage.getItem('nebular_reminder_time') || '';
    });

    const [lastNotifiedDate, setLastNotifiedDate] = useState(() => {
        return localStorage.getItem('nebular_last_notified') || '';
    });

    const [plannerTitle, setPlannerTitle] = useState(() => {
        return localStorage.getItem('nebular_planner_title') || '6개월 목표 달성률';
    });

    // Sync Status
    const [burnDownHistory, setBurnDownHistory] = useState(() => {
        return localStorage.getItem('nebular_history') ? JSON.parse(localStorage.getItem('nebular_history')) : [];
    });

    // Check Sync Status
    // Check Sync Status
    const [syncStatus, setSyncStatus] = useState('idle'); // idle, saving, saved, error
    const [lastSaved, setLastSaved] = useState(null);
    const [isDataLoaded, setIsDataLoaded] = useState(false); // New flag to track if initial load is done

    // Handle Auth & Cloud Sync
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                // If logged in, fetch data from Firestore
                try {
                    const cloudData = await getUserData(currentUser.uid);
                    if (cloudData) {
                        if (cloudData.goals) setGoals(cloudData.goals);
                        if (cloudData.dailyHabits) setDailyHabits(cloudData.dailyHabits);
                        if (cloudData.habits) setHabits(cloudData.habits);
                        if (cloudData.reminderTime) setReminderTime(cloudData.reminderTime);
                        if (cloudData.burnDownHistory) setBurnDownHistory(cloudData.burnDownHistory);
                        if (cloudData.plannerTitle) setPlannerTitle(cloudData.plannerTitle);
                    }
                } catch (error) {
                    console.error("Failed to load user data:", error);
                    // Handle error (maybe show UI alert via syncStatus)
                } finally {
                    setIsDataLoaded(true); // Mark as loaded whether successful or new user
                }
            } else {
                setIsDataLoaded(false); // Reset on logout
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // Condensed Logic: Update Burndown History whenever GOALS change
    useEffect(() => {
        const todayStr = new Date().toISOString().split('T')[0];

        // Calculate total remaining tasks
        const totalRemaining = goals.reduce((acc, g) => {
            const incompleteTasks = g.tasks.filter(t => !t.completed).length;
            return acc + incompleteTasks;
        }, 0);

        setBurnDownHistory(prev => {
            const exists = prev.find(item => item.date === todayStr);
            if (exists) {
                // Update today's entry
                return prev.map(item => item.date === todayStr ? { date: todayStr, tasks: totalRemaining } : item);
            } else {
                // Add new entry for today
                // Keep only last 30 days to avoid unlimited growth
                const newHistory = [...prev, { date: todayStr, tasks: totalRemaining }];
                return newHistory.slice(-30);
            }
        });
    }, [goals]);

    // Consolidated Save Function
    // Consolidated Save Function
    const saveToCloud = async (newData) => {
        if (!user || isLoggingOut.current) return;

        setSyncStatus('saving');
        try {
            await saveUserData(user.uid, newData);
            setSyncStatus('saved');
            setLastSaved(new Date());
            setTimeout(() => setSyncStatus('idle'), 2000);
        } catch (error) {
            console.error("Sync error:", error);
            setSyncStatus('error');
            // Alert removed to prevent disruption, rely on UI status
        }
    };
    // Auto-save effects
    // Auto-save effects
    // Auto-save effects
    useEffect(() => {
        // Only save if user is logged in AND not loading AND not logging out AND data is loaded
        if (user && !loading && !isLoggingOut.current && isDataLoaded) {
            saveToCloud({ goals, dailyHabits, habits, reminderTime, burnDownHistory, plannerTitle });
        }

        // Local storage always syncs for resilience, but cleared on logout
        if (user && !isLoggingOut.current) {
            localStorage.setItem('nebular_goals', JSON.stringify(goals));
            localStorage.setItem('nebular_habits', JSON.stringify(dailyHabits));
            localStorage.setItem('nebular_custom_habits', JSON.stringify(habits));
            localStorage.setItem('nebular_reminder_time', reminderTime);
            localStorage.setItem('nebular_history', JSON.stringify(burnDownHistory));
            localStorage.setItem('nebular_planner_title', plannerTitle);
        }
    }, [goals, dailyHabits, habits, reminderTime, burnDownHistory, plannerTitle, user, loading, isDataLoaded]);

    useEffect(() => {
        localStorage.setItem('nebular_last_notified', lastNotifiedDate);
    }, [lastNotifiedDate]);

    // Check for reminder every 30 seconds
    useEffect(() => {
        if (!reminderTime) return;

        const checkTime = () => {
            const now = new Date();
            const currentHours = String(now.getHours()).padStart(2, '0');
            const currentMinutes = String(now.getMinutes()).padStart(2, '0');
            const currentTimeStr = `${currentHours}:${currentMinutes}`;
            const todayStr = now.toISOString().split('T')[0];

            if (currentTimeStr === reminderTime && lastNotifiedDate !== todayStr) {
                sendNotification("Nebular Planner", "오늘의 목표를 달성할 시간입니다! 🚀");
                setLastNotifiedDate(todayStr);
            }
        };

        const intervalId = setInterval(checkTime, 30000);
        checkTime();

        return () => clearInterval(intervalId);
    }, [reminderTime, lastNotifiedDate]);

    // Data Cleanup
    const resetState = () => {
        setGoals([]);
        setDailyHabits({});
        setHabits([]);
        setReminderTime('');
        setBurnDownHistory([]);
        setPlannerTitle('6개월 목표 달성률');

        localStorage.removeItem('nebular_goals');
        localStorage.removeItem('nebular_habits');
        localStorage.removeItem('nebular_custom_habits');
        localStorage.removeItem('nebular_reminder_time');
        localStorage.removeItem('nebular_history');
        localStorage.removeItem('nebular_planner_title');
    };

    // Actions
    const handleLogin = async () => {
        isLoggingOut.current = false;
        try {
            await loginWithGoogle();
        } catch (e) {
            alert("로그인에 실패했습니다. Firebase 설정을 확인해주세요.");
        }
    };

    const handleLogout = async () => {
        isLoggingOut.current = true;
        // 1. Force save current state to cloud before logging out
        if (user) {
            await saveUserData(user.uid, {
                goals, dailyHabits, habits, reminderTime, burnDownHistory, plannerTitle
            });
        }

        await logout();
        setUser(null);
        setIsDataLoaded(false);
        resetState(); // Clear all local data
    };

    // Explicit Data Reset Action (User Initiated)
    const resetAllData = async () => {
        if (user) {
            // Save empty state to cloud
            await saveUserData(user.uid, {
                goals: [],
                dailyHabits: {},
                habits: [],
                reminderTime: '',
                burnDownHistory: [],
                plannerTitle: '6개월 목표 달성률'
            });
        }
        resetState();
    };

    const toggleTask = (goalId, taskId) => {
        setGoals(prev => prev.map(goal => {
            if (goal.id !== goalId) return goal;
            const updatedTasks = goal.tasks.map(t =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
            );
            const completedCount = updatedTasks.filter(t => t.completed).length;
            const newProgress = Math.round((completedCount / updatedTasks.length) * 100);
            return { ...goal, tasks: updatedTasks, progress: newProgress };
        }));
    };

    const addGoal = (newGoal) => {
        setGoals(prev => [...prev, { ...newGoal, id: Date.now(), tasks: [], progress: 0 }]);
    };

    const deleteGoal = (goalId) => {
        setGoals(prev => prev.filter(g => g.id !== goalId));
    };

    const addTask = (goalId, taskText) => {
        setGoals(prev => prev.map(goal => {
            if (goal.id !== goalId) return goal;
            const newTasks = [...goal.tasks, { id: Date.now(), text: taskText, completed: false }];

            // Recalculate progress
            const completedCount = newTasks.filter(t => t.completed).length;
            const newProgress = Math.round((completedCount / newTasks.length) * 100);

            return { ...goal, tasks: newTasks, progress: newProgress };
        }));
    };

    const deleteTask = (goalId, taskId) => {
        setGoals(prev => prev.map(goal => {
            if (goal.id !== goalId) return goal;
            const newTasks = goal.tasks.filter(t => t.id !== taskId);

            // Recalculate progress
            if (newTasks.length === 0) return { ...goal, tasks: [], progress: 0 };

            const completedCount = newTasks.filter(t => t.completed).length;
            const newProgress = Math.round((completedCount / newTasks.length) * 100);

            return { ...goal, tasks: newTasks, progress: newProgress };
        }));
    };

    const toggleHabit = (date, habitText) => {
        setDailyHabits(prev => {
            const currentHabitsForDate = prev[date] || [];
            const isCompleted = currentHabitsForDate.includes(habitText);

            let newHabitsForDate;
            if (isCompleted) {
                newHabitsForDate = currentHabitsForDate.filter(h => h !== habitText);
            } else {
                newHabitsForDate = [...currentHabitsForDate, habitText];
            }

            return {
                ...prev,
                [date]: newHabitsForDate
            };
        });
    };

    const addHabit = (habit) => {
        setHabits(prev => [...prev, { ...habit, id: Date.now().toString() }]);
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
    };

    const resetHabits = () => {
        setHabits(INITIAL_HABITS);
    };

    // Calculate Streak
    const calculateStreak = () => {
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 365; i++) {
            const d = new Date();
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            if (dailyHabits[dateStr] && dailyHabits[dateStr].length > 0) {
                streak++;
            } else if (i === 0) {
                continue;
            } else {
                break;
            }
        }
        return streak;
    };

    const streak = calculateStreak();

    return (
        <PlannerContext.Provider value={{
            goals, setGoals, toggleTask, addGoal, deleteGoal, addTask, deleteTask,
            dailyHabits, toggleHabit,
            habits, addHabit, deleteHabit, resetHabits,
            streak,
            reminderTime, setReminderTime,
            plannerTitle, setPlannerTitle,
            burnDownHistory,
            user, handleLogin, handleLogout,
            syncStatus,
            saveToCloud: () => saveToCloud({ goals, dailyHabits, habits, reminderTime, burnDownHistory, plannerTitle }),
            lastSaved,
            resetAllData
        }}>
            {children}
        </PlannerContext.Provider>
    );
};
