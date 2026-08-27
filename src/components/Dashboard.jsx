import React, { useState } from 'react';
import { 
  Lightbulb, Trophy, Bot, Calendar, FileUp, 
  Flame, Award, PlayCircle, Home 
} from 'lucide-react';
import ELI10Explainer from './ELI10Explainer';
import KahootQuiz from './KahootQuiz';
import RevisionPlanner from './RevisionPlanner';
import SyllabusUploader from './SyllabusUploader';
import MockInterviewModal from './MockInterviewModal';
import DashboardOverview from './DashboardOverview';

const Dashboard = ({ initialTab = 'eli10', onHomeClick }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showInterview, setShowInterview] = useState(false);
  const [documentsVersion, setDocumentsVersion] = useState(0);

  // Gamification Global State
  const [studentXP, setStudentXP] = useState(320);
  const [studyStreak] = useState(4);

  const handleAddXP = (amount) => {
    setStudentXP(prev => prev + amount);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f5] text-slate-900 flex font-sans selection:bg-[#6650c8] selection:text-white">
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-[#eeebfb] px-5 py-7">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6650c8] text-white shadow-sm"><Bot className="h-5 w-5" /></div>
          <div><p className="text-sm font-extrabold text-[#403b37]">Study Buddy</p><p className="text-xs text-[#8176a9]">learning companion</p></div>
        </div>
        <p className="mt-12 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9189ae]">Workspace</p>
        <nav className="mt-3 space-y-1.5">
          {[
            ['overview', 'Overview', Home], ['syllabus', 'Your materials', FileUp], ['revision', 'Study plans', Calendar],
            ['eli10', 'Learn simply', Lightbulb], ['kahoot', 'Practice quiz', Trophy],
          ].map(([tab, label, Icon]) => <button key={tab} onClick={() => setActiveTab(tab)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${activeTab === tab ? 'bg-white text-[#6650c8] shadow-sm' : 'text-[#6e6880] hover:bg-white/60'}`}><Icon className="h-4 w-4" />{label}</button>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-white/70 p-4"><p className="text-xs font-bold text-[#5c5572]">Your rhythm</p><p className="mt-2 text-2xl font-extrabold text-[#6650c8]">4 days</p><p className="text-xs text-[#8e879c]">Keep showing up gently.</p></div>
      </aside>
      <div className="min-w-0 flex-1">
      
      {/* Clean Light Header Navigation */}
      <header className="border-b border-[#ebe8e4] bg-[#fffefd]/95 backdrop-blur-md sticky top-0 z-30 shadow-xs lg:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="flex items-center justify-between h-16">
            {/* Brand / Home Toggle */}
            <div 
              onClick={onHomeClick}
              className="flex items-center gap-3 cursor-pointer group"
              title="Return to Home Overview"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 tracking-tight text-base flex items-center gap-1.5">
                  <span className="text-blue-600 font-extrabold text-xs bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded">IBM</span>
                  Study Buddy
                </div>
              </div>
            </div>

            {/* Quick Actions & Stats */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={onHomeClick}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>

              <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1 text-orange-600">
                  <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                  <span>{studyStreak}d Streak</span>
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 text-purple-700">
                  <Award className="w-3.5 h-3.5 text-purple-600" />
                  <span>{studentXP} XP</span>
                </span>
              </div>

              <button
                onClick={() => setShowInterview(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-all cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Mock Screener</span>
              </button>
            </div>
          </div>

          {/* Clean Light Tab Navigation */}
          <div className="flex overflow-x-auto space-x-1 py-2 border-t border-slate-100 no-scrollbar">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('syllabus')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'syllabus'
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FileUp className="w-4 h-4" />
              <span>Your materials</span>
            </button>

            <button
              onClick={() => setActiveTab('eli10')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'eli10'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>“Explain Like I’m 10”</span>
            </button>

            <button
              onClick={() => setActiveTab('revision')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'revision'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Revision & Study Plans</span>
            </button>

            <button
              onClick={() => setActiveTab('kahoot')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'kahoot'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Kahoot Practice Tests</span>
            </button>

          </div>

        </div>
      </header>

      {/* Main Tab Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex-1 w-full">
        {activeTab === 'overview' && <DashboardOverview onOpenTab={setActiveTab} />}
        {activeTab === 'eli10' && <ELI10Explainer onAddXP={handleAddXP} />}
        {activeTab === 'kahoot' && <KahootQuiz onAddXP={handleAddXP} documentsVersion={documentsVersion} />}
        {activeTab === 'revision' && <RevisionPlanner onAddXP={handleAddXP} documentsVersion={documentsVersion} />}
        {activeTab === 'syllabus' && <SyllabusUploader onAddXP={handleAddXP} onDocumentsChanged={() => setDocumentsVersion(version => version + 1)} />}
      </main>

      {/* Mock Technical Screener Modal */}
      {showInterview && (
        <MockInterviewModal
          onClose={() => setShowInterview(false)}
          initialRole="Computer Science & AI Engineer"
        />
      )}

      </div>
    </div>
  );
};

export default Dashboard;
