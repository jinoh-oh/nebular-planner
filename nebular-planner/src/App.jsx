import React, { useState } from 'react';
import { PlannerProvider, usePlanner } from './context/PlannerContext';
import { requestNotificationPermission, sendNotification } from './services/NotificationService';
import { Sparkles, Bell, LayoutDashboard, ListTodo, CalendarCheck, Settings as SettingsIcon } from 'lucide-react';
import './styles/global.css';

import Dashboard from './components/Dashboard/Dashboard';
import GoalList from './components/GoalList/GoalList';
import DailyLog from './components/DailyLog/DailyLog';
import Settings from './components/Settings/Settings';

const AppContent = () => {
  const { user, loading, handleLogin } = usePlanner();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleNotifyTest = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      sendNotification("Nebular Planner", "오늘의 목표를 달성할 시간입니다! 🚀");
    }
  };

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        Loading...
      </div>
    );
  }

  // 로그인/로그아웃 처리는 Header의 버튼으로
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles color="var(--color-accent)" />
          <h1 style={{ background: 'linear-gradient(to right, #fff, #a0a0b0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Nebular Planner
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {user ? (
            <button onClick={handleNotifyTest} className="glass-card" style={{ padding: '10px', color: 'white', cursor: 'pointer', display: 'flex', gap: '8px' }}>
              <Bell size={18} /> 알림 테스트
            </button>
          ) : (
            <button onClick={handleLogin} className="btn-primary" style={{ padding: '10px 20px', display: 'flex', gap: '8px' }}>
              구글 로그인
            </button>
          )}
        </div>
      </header>

      {/* 로그인했을 때만 네비게이션 보이기 */}
      {user && (
        <nav className="responsive-nav">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={activeTab === 'dashboard' ? 'btn-primary' : 'glass-card'}
            style={{ padding: '10px 20px', color: 'white' }}
          >
            <LayoutDashboard size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
            대시보드
          </button>
          <button
            onClick={() => setActiveTab('goals')}
            className={activeTab === 'goals' ? 'btn-primary' : 'glass-card'}
            style={{ padding: '10px 20px', color: 'white' }}
          >
            <ListTodo size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
            목표 관리
          </button>
          <button
            onClick={() => setActiveTab('daily')}
            className={activeTab === 'daily' ? 'btn-primary' : 'glass-card'}
            style={{ padding: '10px 20px', color: 'white' }}
          >
            <CalendarCheck size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
            일일 기록
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={activeTab === 'settings' ? 'btn-primary' : 'glass-card'}
            style={{ padding: '10px 20px', color: 'white' }}
          >
            <SettingsIcon size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
            설정
          </button>
        </nav>
      )}

      <main>
        {/* 로그인 안했으면 대시보드(랜딩)만 보여줌 */}
        {!user ? (
          <Dashboard setActiveTab={setActiveTab} />
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
            {activeTab === 'goals' && <GoalList />}
            {activeTab === 'daily' && <DailyLog />}
            {activeTab === 'settings' && <Settings />}
          </>
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <PlannerProvider>
      <AppContent />
    </PlannerProvider>
  );
}

export default App;
