import React from 'react';
import { usePlanner } from '../../context/PlannerContext';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Target, BarChart3, Cloud } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className="glass-card"
        style={{
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.05)'
        }}
    >
        <div style={{
            background: 'rgba(58, 134, 255, 0.2)',
            padding: '12px',
            borderRadius: '50%',
            marginBottom: '15px',
            color: '#4cc9f0'
        }}>
            <Icon size={24} />
        </div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', color: 'white' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#a0a0b0', lineHeight: '1.5' }}>{description}</p>
    </motion.div>
);

const WelcomeScreen = () => {
    const { handleLogin } = usePlanner();

    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: 'center', marginBottom: '60px' }}
            >
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(58, 134, 255, 0.1)',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    marginBottom: '20px',
                    border: '1px solid rgba(58, 134, 255, 0.2)'
                }}>
                    <Sparkles size={16} color="#4cc9f0" />
                    <span style={{ color: '#4cc9f0', fontSize: '0.9rem', fontWeight: '500' }}>2026년, 당신의 목표를 달성하세요</span>
                </div>

                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    marginBottom: '20px',
                    background: 'linear-gradient(135deg, #fff 0%, #a0a0b0 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: '1.2'
                }}>
                    Nebular Planner
                </h1>

                <p style={{
                    fontSize: '1.2rem',
                    color: '#a0a0b0',
                    maxWidth: '600px',
                    margin: '0 auto 40px',
                    lineHeight: '1.6'
                }}>
                    우주처럼 무한한 가능성을 가진 당신의 목표.<br />
                    체계적인 시각화와 데이터 기반 관리로 현실로 만드세요.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogin}
                    className="btn-primary"
                    style={{
                        fontSize: '1.1rem',
                        padding: '15px 40px',
                        borderRadius: '30px',
                        boxShadow: '0 10px 30px rgba(58, 134, 255, 0.3)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                >
                    구글 계정으로 시작하기 <ArrowRight size={20} />
                </motion.button>
            </motion.div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                width: '100%',
                maxWidth: '1000px'
            }}>
                <FeatureCard
                    icon={Target}
                    title="목표 시각화"
                    description="6개월 장기 목표와 세부 태스크를 한눈에 파악하고 진척도를 관리하세요."
                    delay={0.2}
                />
                <FeatureCard
                    icon={BarChart3}
                    title="데이터 분석"
                    description="활동 로그를 바탕으로 제공되는 다양한 차트로 당신의 성장을 확인하세요."
                    delay={0.4}
                />
                <FeatureCard
                    icon={Cloud}
                    title="클라우드 동기화"
                    description="PC, 태블릿, 모바일 어디서든 끊김 없이 목표를 관리하세요."
                    delay={0.6}
                />
            </div>
        </div>
    );
};

export default WelcomeScreen;
