---
marp: true
theme: gaia
class: lead
backgroundColor: #fff
backgroundImage: url('https://marp.app/assets/hero-background.svg')
---

# Antigravity 활용 앱 개발 세미나
## Nebular Planner 케이스 스터디

![w:600](./seminar_slide_cover.png)

---

## 1. 세미나 개요

- **주제**: AI 에이전트와 함께하는 모던 웹 앱 개발
- **대상**:
    - 개발자 (AI 페어 프로그래밍 노하우)
    - 비개발자 (기획자, PM, 학생)
- **목표**:
    1. AI 협업 흐름 이해
    2. 복잡한 문제 해결 과정 학습
    3. "나도 할 수 있다"는 자신감 고취

---

## 2. 왜 Antigravity인가?

### **1. 자연어 소통**
"차트 바꿔줘" 같은 말로 코드를 수정합니다.
### **2. 맥락 이해**
프로젝트 전체 구조와 이전 대화를 기억합니다.
### **3. 문제 해결 능력**
단순 코딩을 넘어 에러 원인을 분석하고 해결책을 제안합니다.

---

## 3. 프로젝트 소개: Nebular Planner

**"우주의 리듬에 맞춘 6개월 목표 달성 플래너"**

- **Tech Stack**: React, Vite, CSS (Glassmorphism), Firebase
- **주요 기능**:
    - 구글 로그인 & 클라우드 동기화
    - 목표(Goal) & 습관(Habit) 관리
    - 간트 차트 & 데이터 시각화

---

## 4. 개발 스토리: Phase 1 & 2

### **초기 구축 (Foundation)**
- AI가 Vite 프로젝트 구조 제안 및 보일러플레이트 생성
- Glassmorphism 디자인 시스템 구축

### **핵심 기능 (Core Features)**
- `PlannerContext`로 복잡한 상태 관리 (CRUD)
- 로컬 스토리지 연동으로 데이터 영속성 확보

---

## 4. 개발 스토리: Phase 3

### **클라우드 연동 및 동기화**

- **도전 과제**: PC-모바일 데이터 불일치
- **해결 과정**:
    1. 상태 추적 로직 통합 (`saveToCloud`)
    2. 데이터 누락 지점(reminderTime) 식별 및 수정
    3. **Sync Indicator (동기화 표시기)** 추가로 사용자 불안 해소

---

## 4. 개발 스토리: Phase 4

### **시각화 및 피드백 반영**

- **Pivot**: "번다운 차트가 어려워요" -> **"간트 차트"**로 교체
- AI와의 협업으로 복잡한 차트 로직(D-Day 계산, 진행률)을 단숨에 구현
- UI 가독성 (여백, 폰트) 개선

---

## 5. 결론 및 인사이트

1.  **속도와 유연성**: 기획 변경에도 즉각 대응
2.  **문제 해결 파트너**: 기술적 난관(동기화 등) 극복의 핵심 조력자
3.  **사용자 중심 개발**: 구현보다 "경험(UX)"에 집중 가능

---

## 6. Q & A

- **Q. Firebase 설정은?**
    - A. Console에서 Auth/DB 켜고 Config만 복사하면 끝!
- **Q. 왜 바닐라 CSS?**
    - A. Glassmorphism의 디테일한 질감 표현을 위해 직접 제어.
- **Q. AI 코드 유지보수는?**
    - A. AI는 "빠른 주니어". 컴포넌트 단위로 쪼개서 시키고, 반드시 리뷰할 것.
