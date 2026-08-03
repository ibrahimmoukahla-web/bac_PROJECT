import React, { useState } from 'react';
import appData from './data.json';
import { 
  MdDashboard, 
  MdPerson, 
  MdSearch, 
  MdNotificationsNone, 
  MdStar, 
  MdArrowForward,
  MdCheckCircle,
  MdPlayCircleFilled,
  MdAdd,
  MdChevronRight,
  MdLightbulb,
  MdMoreVert,
  MdEmail,
  MdLocationOn,
  MdSchool,
  MdLocalFireDepartment,
  MdTimer
} from 'react-icons/md';
import { FaGraduationCap } from 'react-icons/fa';
import { LuSparkles } from 'react-icons/lu';
import { FiTrendingUp } from 'react-icons/fi';
import { BiTimeFive } from 'react-icons/bi';
import './AppDashboard.css';

export default function AppDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, bacCountdown, progress, recommendations, subjects, todayPlan, achievements } = appData;

  return (
    <div className="app-container" dir="rtl">
      {/* القائمة الجانبية */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><FaGraduationCap /></div>
          <h2>NexBAC</h2>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <MdDashboard /> <span>لوحة التحكم</span>
          </button>

          <button 
            className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <MdPerson /> <span>الملف الشخصي</span>
          </button>
        </nav>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="main-viewport">
        {/* الترويسة العلوية */}
        <header className="top-nav">
          <div className="search-box">
            <MdSearch />
            <input type="text" placeholder="ابحث عن دروس، مواضيع، ملخصات..." />
          </div>

          <div className="nav-controls">
            <button className="icon-badge"><MdNotificationsNone /></button>
            <div className="user-pill" onClick={() => setActiveTab('profile')}>
              <img src={user.avatar} alt={user.name} />
              <span>{user.name}</span>
            </div>
          </div>
        </header>

        {/* عرض لوحة التحكم */}
        {activeTab === 'dashboard' && (
          <div className="view-grid">
            <div className="grid-main">
              {/* الترحيب والتقدم */}
              <div className="hero-row">
                <div className="welcome-card">
                  <div>
                    <h1>أهلاً بعودتك، {user.name}!</h1>
                    <p>لديك {todayPlan.length} جلسات مراجعة مجدولة اليوم. استمر في التقدم!</p>
                    <button className="cta-btn">متابعة الدراسة <MdArrowForward /></button>
                  </div>
                  <div className="bac-badge">⏳ BAC {bacCountdown.examYear}: {bacCountdown.daysLeft} يوم</div>
                </div>

                <div className="progress-card">
                  <h3>التقدم الإجمالي</h3>
                  <div className="perc-num">{progress.overallPercentage}%</div>
                  <div className="p-bar"><div style={{ width: `${progress.overallPercentage}%` }}></div></div>
                  <div className="p-meta">
                    <span>الدروس المكتملة: {progress.completedTopics}/{progress.totalTopics}</span>
                    <span>{progress.timeSpentHours} ساعة مراجعة</span>
                  </div>
                </div>
              </div>

              {/* التوصيات */}
              <section className="section-group">
                <h3>توصيات الذكاء الاصطناعي</h3>
                <div className="cards-row">
                  {recommendations.map(rec => (
                    <div key={rec.id} className={`rec-box ${rec.type}`}>
                      <LuSparkles />
                      <div>
                        <h4>{rec.title}</h4>
                        <p>{rec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* المواد وخطة اليوم */}
              <div className="split-row">
                <div className="subjects-block">
                  <h3>المواد الدراسية</h3>
                  <div className="sub-grid">
                    {subjects.map(sub => (
                      <div key={sub.id} className="sub-item">
                        <h4>{sub.name}</h4>
                        <span>{sub.lessonsCount} درس</span>
                        <div className="bar"><div style={{ width: `${sub.completedPercent}%`, background: sub.color }}></div></div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="plan-block">
                  <h3>برنامج اليوم</h3>
                  <div className="plan-list">
                    {todayPlan.map(item => (
                      <div key={item.id} className="plan-item">
                        {item.status === 'completed' ? <MdCheckCircle className="icon green" /> : <MdPlayCircleFilled className="icon blue" />}
                        <div>
                          <strong>{item.subject}</strong>
                          <small>{item.time}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* المساعد الجانبي */}
            <aside className="chat-aside">
              <div className="chat-head">
                <FaGraduationCap />
                <div>
                  <h4>NexBAC AI</h4>
                  <small>متصل الآن</small>
                </div>
              </div>
              <div className="chat-messages">
                <div className="msg bot">مرحباً {user.name}! كيف تسير مراجعتك للهندسة الكهربائية والرياضيات اليوم؟</div>
                <div className="msg user">أحتاج إلى ملخص بسيط عن الدارة RC.</div>
                {/* <div className="msg bot">الدارة RC تتكون من مقاومة R ومكثفة C. معادلة التفريغ هي: $v(t) = V_0 e^{-t/"RC"}$</div> */}
              </div>
            </aside>
          </div>
        )}

        {/* عرض صفحة البروفايل */}
        {activeTab === 'profile' && (
          <div className="profile-view">
            <div className="profile-header-card">
              <img src={user.avatar} alt={user.name} className="avatar-lg" />
              <div className="profile-info">
                <h2>{user.name}</h2>
                <div className="tags">
                  <span><MdSchool /> {user.stream}</span>
                  <span><MdLocationOn /> {user.wilaya}</span>
                  <span><MdEmail /> {user.email}</span>
                </div>
              </div>
              <div className="level-badge">
                <span>المستوى {user.level}</span>
                <small>{user.totalXp} / {user.nextLevelXp} XP</small>
              </div>
            </div>

            <div className="profile-stats-grid">
              <div className="p-stat">
                <MdLocalFireDepartment className="fire" />
                <div>
                  <h4>{user.streakDays} أيام</h4>
                  <small>سلسلة الالتزام المتواصل</small>
                </div>
              </div>
              <div className="p-stat">
                <MdTimer className="timer" />
                <div>
                  <h4>{user.dailyTargetHours} ساعات</h4>
                  <small>الهدف اليومي للمراجعة</small>
                </div>
              </div>
            </div>

            <div className="achievements-section">
              <h3>الإنجازات والأوسمة</h3>
              <div className="achievements-grid">
                {achievements.map(ach => (
                  <div key={ach.id} className={`ach-card ${ach.unlocked ? 'unlocked' : 'locked'}`}>
                    <span className="ach-icon">{ach.icon}</span>
                    <div>
                      <h4>{ach.title}</h4>
                      <p>{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}