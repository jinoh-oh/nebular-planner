import React, { useState } from 'react';
import { usePlanner } from '../../context/PlannerContext';
import { Trash2, Plus, Link as LinkIcon, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
    const {
        habits, addHabit, deleteHabit, reminderTime, setReminderTime,
        resetAllData, user, handleLogin, handleLogout,
        plannerTitle, setPlannerTitle,
        saveToCloud, lastSaved, syncStatus
    } = usePlanner();
    const [newItem, setNewItem] = useState('');
    const [newLink, setNewLink] = useState('');

    const handleReset = () => {
        if (window.confirm("⚠️ 경고: 모든 목표, 습관, 기록이 영구적으로 삭제됩니다. 정말 초기화하시겠습니까?")) {
            resetAllData();
        }
    };

    const handleManualSave = () => {
        if (user) {
            saveToCloud();
        } else {
            alert("로그인이 필요합니다.");
        }
    };

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newItem.trim()) return;
        addHabit({ text: newItem, link: newLink });
        setNewItem('');
        setNewLink('');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', paddingBottom: '50px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>⚙️ 설정</h2>

            {/* Account Settings */}
            <div className="glass-card" style={{ padding: '20px', marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '15px', background: 'rgba(58, 134, 255, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>☁️ 클라우드 동기화</h3>
                        <p style={{ color: '#a0a0b0', fontSize: '0.9rem' }}>
                            {user ? `${user.displayName || user.email}님 환영합니다!` : '로그인하여 어디서든 데이터를 확인하세요.'}
                        </p>
                    </div>
                    {user ? (
                        <button
                            onClick={handleLogout}
                            className="glass-card"
                            style={{ padding: '10px 15px', color: '#ff4d4d', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                        >
                            <LogOut size={16} /> 로그아웃
                        </button>
                    ) : (
                        <button
                            onClick={handleLogin}
                            className="btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                        >
                            <User size={16} /> 구글 로그인
                        </button>
                    )}
                </div>

                {user && (
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '0.9rem', color: '#a0a0b0' }}>
                            상태: <span style={{ color: syncStatus === 'saved' ? '#4cc9f0' : syncStatus === 'error' ? '#ff4d4d' : 'white' }}>
                                {syncStatus === 'idle' ? '대기 중' : syncStatus === 'saving' ? '저장 중...' : syncStatus === 'saved' ? '저장됨' : '오류'}
                            </span>
                            {lastSaved && <span style={{ marginLeft: '10px' }}>({lastSaved.toLocaleTimeString()})</span>}
                        </div>
                        <button
                            onClick={handleManualSave}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                color: 'white',
                                padding: '5px 10px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '0.8rem'
                            }}
                        >
                            지금 저장하기
                        </button>
                    </div>
                )}
            </div>

            {/* Title Setting */}
            <div className="glass-card" style={{ padding: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>🏷️ 메인 타이틀(기간)</h3>
                    <p style={{ color: '#a0a0b0', fontSize: '0.9rem' }}>대시보드에 표시될 기간을 설정하세요.</p>
                </div>
                <input
                    type="text"
                    value={plannerTitle}
                    onChange={(e) => setPlannerTitle(e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '8px',
                        border: '1px solid var(--glass-border)',
                        background: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        fontSize: '1.1rem',
                        width: '200px',
                        textAlign: 'right'
                    }}
                />
            </div>

            {/* Notification Setting */}
            <div className="glass-card" style={{ padding: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>⏰ 매일 알림 받기</h3>
                    <p style={{ color: '#a0a0b0', fontSize: '0.9rem' }}>정해진 시간에 브라우저 알림을 보냅니다.</p>
                </div>
                <input
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    style={{
                        padding: '10px',
                        borderRadius: '8px',
                        border: '1px solid var(--glass-border)',
                        background: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        fontSize: '1.1rem'
                    }}
                />
            </div>

            <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>📝 습관 편집</h2>

            <form onSubmit={handleAdd} className="glass-card" style={{ padding: '20px', marginBottom: '30px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>새로운 습관</label>
                    <input
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        placeholder="예: 물 2L 마시기"
                        style={{
                            width: '100%',
                            padding: '12px',
                            borderRadius: '8px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(0,0,0,0.3)',
                            color: 'white'
                        }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#a0a0b0' }}>관련 링크 (선택)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <LinkIcon size={18} color="#a0a0b0" />
                        <input
                            type="text"
                            value={newLink}
                            onChange={(e) => setNewLink(e.target.value)}
                            placeholder="https://..."
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        />
                    </div>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    <Plus size={18} /> 추가하기
                </button>
            </form>

            <h3 style={{ marginBottom: '15px', color: '#a0a0b0' }}>현재 목록</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <AnimatePresence>
                    {habits.map(habit => (
                        <motion.div
                            key={habit.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="glass-card"
                            style={{
                                padding: '15px 20px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}
                        >
                            <div>
                                <div style={{ fontSize: '1.1rem' }}>{habit.text}</div>
                                {habit.link && <div style={{ fontSize: '0.8rem', color: '#a0a0b0', marginTop: '4px' }}>{habit.link}</div>}
                            </div>
                            <button
                                onClick={() => deleteHabit(habit.id)}
                                style={{
                                    background: 'rgba(255, 0, 0, 0.1)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    padding: '8px',
                                    cursor: 'pointer',
                                    color: '#ff4d4d'
                                }}
                            >
                                <Trash2 size={18} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>

            </div>

            <div style={{ marginTop: '40px', textAlign: 'center' }}>
                <button
                    onClick={handleReset}
                    style={{
                        background: 'transparent',
                        border: '1px solid #ff4d4d',
                        color: '#ff4d4d',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                    }}
                >
                    ⚠️ 모든 데이터 초기화
                </button>
            </div>
        </div>
    );
};

export default Settings;
