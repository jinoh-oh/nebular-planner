import React, { useState } from 'react';
import { usePlanner } from '../../context/PlannerContext';
import { CheckCircle2, Circle, Trophy, Plus, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GoalItem = ({ goal, toggleTask, deleteGoal, addTask, deleteTask }) => {
    const [newTaskText, setNewTaskText] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTaskText.trim()) {
            addTask(goal.id, newTaskText);
            setNewTaskText('');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card"
            style={{ padding: '20px', marginBottom: '20px', position: 'relative' }}
        >
            <button
                onClick={() => deleteGoal(goal.id)}
                style={{
                    position: 'absolute', top: '20px', right: '20px',
                    background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4d', opacity: 0.7
                }}
                title="목표 삭제"
            >
                <Trash2 size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
                    <Trophy size={20} color="var(--color-primary)" />
                    {goal.title}
                </h3>
                <span style={{
                    background: 'rgba(58, 134, 255, 0.2)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    color: '#3a86ff',
                    fontSize: '0.9rem',
                    marginLeft: '15px'
                }}>
                    {goal.progress}% 달성
                </span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '15px', paddingLeft: '30px' }}>
                마감일: {goal.deadline} | 카테고리: {goal.category}
            </div>

            <div style={{ paddingLeft: '10px' }}>
                {goal.tasks.map(task => (
                    <div
                        key={task.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '8px 0',
                            color: task.completed ? 'var(--color-text-muted)' : 'var(--color-text-main)',
                            textDecoration: task.completed ? 'line-through' : 'none',
                            transition: 'all 0.2s',
                            justifyContent: 'space-between'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 }} onClick={() => toggleTask(goal.id, task.id)}>
                            {task.completed ?
                                <CheckCircle2 color="var(--color-accent)" size={20} /> :
                                <Circle color="#555" size={20} />
                            }
                            <span>{task.text}</span>
                        </div>
                        <button onClick={() => deleteTask(goal.id, task.id)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>
                            <X size={16} />
                        </button>
                    </div>
                ))}

                <form onSubmit={handleAddTask} style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Plus size={16} color="#666" />
                    <input
                        type="text"
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        placeholder="새 할 일 추가..."
                        style={{
                            background: 'transparent', border: 'none', borderBottom: '1px solid #444',
                            color: 'white', padding: '5px', flex: 1, outline: 'none'
                        }}
                    />
                </form>
            </div>
        </motion.div>
    );
};

const AddGoalForm = ({ addGoal, setIsAdding }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Personal');
    const [deadline, setDeadline] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !deadline) return;
        addGoal({ title, category, deadline });
        setIsAdding(false);
    };

    return (
        <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            className="glass-card"
            style={{ padding: '20px', marginBottom: '30px', border: '1px solid var(--color-primary)' }}
        >
            <div style={{ display: 'grid', gap: '15px' }}>
                <input
                    type="text"
                    placeholder="목표 제목 (예: 자격증 취득)"
                    value={title} onChange={(e) => setTitle(e.target.value)}
                    required
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #444', padding: '10px', color: 'white', borderRadius: '8px' }}
                />
                <div style={{ display: 'flex', gap: '10px' }}>
                    <select
                        value={category} onChange={(e) => setCategory(e.target.value)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #444', padding: '10px', color: 'white', borderRadius: '8px', flex: 1 }}
                    >
                        <option value="Personal">개인</option>
                        <option value="Work">업무</option>
                        <option value="Study">공부</option>
                        <option value="Health">건강</option>
                        <option value="Finance">금융</option>
                    </select>
                    <input
                        type="date"
                        value={deadline} onChange={(e) => setDeadline(e.target.value)}
                        required
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #444', padding: '10px', color: 'white', borderRadius: '8px', flex: 1 }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={() => setIsAdding(false)} style={{ padding: '8px 16px', borderRadius: '6px', background: 'transparent', color: '#aaa', border: '1px solid #444', cursor: 'pointer' }}>취소</button>
                    <button type="submit" className="btn-primary" style={{ padding: '8px 24px', borderRadius: '6px', cursor: 'pointer' }}>추가하기</button>
                </div>
            </div>
        </motion.form>
    );
};

const GoalList = () => {
    const { goals, toggleTask, addGoal, deleteGoal, addTask, deleteTask } = usePlanner();
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h2 style={{ margin: 0 }}>🎯 목표 및 할 일 관리</h2>
                {!isAdding && (
                    <button onClick={() => setIsAdding(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', cursor: 'pointer' }}>
                        <Plus size={18} /> 목표 추가
                    </button>
                )}
            </div>

            <AnimatePresence>
                {isAdding && <AddGoalForm addGoal={addGoal} setIsAdding={setIsAdding} />}
            </AnimatePresence>

            <AnimatePresence>
                {goals.map(goal => (
                    <GoalItem
                        key={goal.id}
                        goal={goal}
                        toggleTask={toggleTask}
                        deleteGoal={deleteGoal}
                        addTask={addTask}
                        deleteTask={deleteTask}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default GoalList;
