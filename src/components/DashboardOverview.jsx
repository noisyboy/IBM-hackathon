import React, { useEffect, useMemo, useState } from 'react';
import { Activity, Check, Clock3, Dumbbell, Heart, Leaf, Play, Plus, Sparkles, Wind } from 'lucide-react';

const GREETINGS = [
  ['A gentle start', "Hello, learner. Let's make today count."],
  ['A clear moment', 'Welcome back. One focused step is enough for today.'],
  ['Your study space', 'Good to see you. Let curiosity set the pace.'],
  ['A fresh page', 'Ready when you are. Begin with something small.'],
];

const ACTIVITIES = [
  { name: 'Morning walk', detail: '20 min · Light pace', color: 'bg-[#dff2e8] text-[#31745b]' },
  { name: 'Stretch and mobility', detail: '10 min · Reset your body', color: 'bg-[#fbe7d8] text-[#a35f45]' },
  { name: 'Easy cycling', detail: '25 min · Comfortable pace', color: 'bg-[#e8e4f7] text-[#6859a1]' },
  { name: 'Bodyweight circuit', detail: '15 min · Three simple rounds', color: 'bg-[#e5eef8] text-[#4d7199]' },
  { name: 'Outdoor jog', detail: '20 min · Steady pace', color: 'bg-[#f8ecd1] text-[#9b7445]' },
  { name: 'Desk mobility', detail: '8 min · Loosen shoulders and hips', color: 'bg-[#e3eff0] text-[#568a8a]' },
];

const QUOTE_LIBRARY = [
  { content: 'The present moment is enough.', author: 'Unknown' },
  { content: 'Small steps, done consistently, create real progress.', author: 'Study Buddy' },
  { content: 'Breathe. Learn. Repeat.', author: 'Focus Ritual' },
  { content: 'Discipline is choosing what you want most over what you want now.', author: 'Abraham Lincoln' },
  { content: 'Your future is built one study session at a time.', author: 'Learning Habit' },
];

const getStored = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const formatDuration = (seconds) => `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
const formatTimer = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

const DashboardOverview = ({ onOpenTab }) => {
  const [greeting] = useState(() => GREETINGS[Math.floor(Math.random() * GREETINGS.length)]);
  const [meditationSeconds, setMeditationSeconds] = useState(0);
  const [meditationDone, setMeditationDone] = useState(() => getStored('studyBuddyMeditationDate', '') === new Date().toISOString().slice(0, 10));
  const [studySeconds, setStudySeconds] = useState(() => getStored('studyBuddyStudySeconds', 0));
  const [activityCount, setActivityCount] = useState(() => getStored('studyBuddyActivityCount', 0));
  const [activityOffset, setActivityOffset] = useState(() => getStored('studyBuddyActivityOffset', 0));
  const [loggedActivity, setLoggedActivity] = useState(false);
  const isMeditating = meditationSeconds > 0;
  const [quote, setQuote] = useState(() => QUOTE_LIBRARY[0]);

  useEffect(() => {
    const timer = setInterval(() => setStudySeconds((seconds) => seconds + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => { localStorage.setItem('studyBuddyStudySeconds', JSON.stringify(studySeconds)); }, [studySeconds]);
  useEffect(() => {
    if (!isMeditating) return undefined;
    const timer = setInterval(() => setMeditationSeconds((seconds) => {
      if (seconds <= 1) {
        const today = new Date().toISOString().slice(0, 10);
        localStorage.setItem('studyBuddyMeditationDate', JSON.stringify(today));
        setMeditationDone(true);
        return 0;
      }
      return seconds - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [isMeditating]);

  useEffect(() => {
    const randomQuote = QUOTE_LIBRARY[Math.floor(Math.random() * QUOTE_LIBRARY.length)];
    setQuote(randomQuote);
  }, []);

  const beginMeditation = () => {
    if (meditationDone) {
      setMeditationDone(false);
      localStorage.removeItem('studyBuddyMeditationDate');
    } else if (!meditationSeconds) setMeditationSeconds(120);
  };
  const suggestedActivities = useMemo(() => [0, 1, 2].map((index) => ACTIVITIES[(activityOffset + index) % ACTIVITIES.length]), [activityOffset]);
  const focusLabel = studySeconds < 300 ? 'Starting' : studySeconds < 1800 ? 'Building' : 'Focused';
  const wellnessDays = activityCount + (meditationDone ? 1 : 0);
  const logActivity = () => {
    setActivityCount((count) => { const next = count + 1; localStorage.setItem('studyBuddyActivityCount', JSON.stringify(next)); return next; });
    setActivityOffset((offset) => { const next = (offset + 3) % ACTIVITIES.length; localStorage.setItem('studyBuddyActivityOffset', JSON.stringify(next)); return next; });
    setLoggedActivity(true);
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="relative overflow-hidden rounded-[28px] bg-[#f7e8c9] p-7 sm:p-9"><div className="relative z-10 max-w-lg"><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a96943]">{greeting[0]}</p><h1 className="max-w-md text-3xl font-extrabold tracking-tight text-[#3f3b38] sm:text-4xl">{greeting[1]}</h1><p className="mt-4 max-w-md text-sm leading-6 text-[#746257]">Your active study time and wellness actions are tracked in this browser. Choose one small action for your mind, body, and course.</p><button onClick={() => onOpenTab('eli10')} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#6650c8] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#5540b0]"><Sparkles className="h-4 w-4" /> Continue learning</button></div><div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-[#f4d39c] opacity-70" /><div className="absolute right-16 top-10 h-16 w-16 rounded-full bg-[#fff2d8]" /></div>
        <div className={`rounded-[28px] bg-[#e3eff0] p-7 transition-all duration-500 ${meditationSeconds ? 'min-h-[310px]' : ''}`}><div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/70 text-[#568a8a]"><Wind className="h-5 w-5" /></div><span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-[#568a8a]">{meditationSeconds ? 'In progress' : '2 min reset'}</span></div>{meditationSeconds ? <div className="mt-7 text-center"><p className="font-mono text-6xl font-bold tracking-widest text-[#3e5d5d]">{formatTimer(meditationSeconds)}</p><p className="mt-4 text-sm italic leading-6 text-[#668080]">&quot;{quote.content}&quot;</p><p className="mt-1 text-xs font-bold text-[#568a8a]">{quote.author}</p><button onClick={() => setMeditationSeconds(0)} className="mt-6 rounded-xl border border-[#6fa69b] px-5 py-2 text-sm font-bold text-[#568a8a] hover:bg-white/60">Stop meditation</button></div> : <><h2 className="mt-8 text-xl font-extrabold text-[#3e5d5d]">Breathe before you begin</h2><p className="mt-2 text-sm leading-6 text-[#668080]">A short pause can make the next study block feel lighter.</p><button onClick={beginMeditation} className="mt-6 flex items-center gap-2 text-sm font-bold text-[#568a8a]">{meditationDone ? <Check className="h-4 w-4" /> : <Play className="h-4 w-4" />}{meditationDone ? 'Completed today' : 'Start meditation'}</button></>}</div>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-[#ebe8e4]"><div className="flex items-center gap-3 text-[#6650c8]"><Clock3 className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wider text-[#8c8580]">Active study</span></div><p className="mt-4 text-2xl font-extrabold text-[#403b37]">{formatDuration(studySeconds)}</p><p className="mt-1 text-xs text-[#948b84]">Tracked while this dashboard is open</p></div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-[#ebe8e4]"><div className="flex items-center gap-3 text-[#d57952]"><Heart className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wider text-[#8c8580]">Wellness actions</span></div><p className="mt-4 text-2xl font-extrabold text-[#403b37]">{wellnessDays} completed</p><p className="mt-1 text-xs text-[#948b84]">Meditation and movement logged here</p></div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-[#ebe8e4]"><div className="flex items-center gap-3 text-[#568a8a]"><Leaf className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wider text-[#8c8580]">Focus level</span></div><p className="mt-4 text-2xl font-extrabold text-[#403b37]">{focusLabel}</p><p className="mt-1 text-xs text-[#948b84]">Based on your active session</p></div>
      </div>
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-[24px] bg-white p-6 ring-1 ring-[#ebe8e4] transition-all duration-500"><div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8580]">Meditation</p><h2 className="mt-2 text-xl font-extrabold text-[#403b37]">A quiet minute for you</h2></div><div className="rounded-2xl bg-[#e3eff0] p-3 text-[#568a8a]"><Wind className="h-5 w-5" /></div></div><p className="mt-4 text-sm leading-6 text-[#766e68]">{meditationSeconds ? `Keep breathing steadily. ${formatTimer(meditationSeconds)} remaining.` : 'Reset your attention with a guided breathing pause before your next lesson.'}</p><div className="mt-4 rounded-2xl bg-[#fffaf0] p-4"><p className="text-sm italic leading-6 text-[#756047]">&quot;{quote.content}&quot;</p><p className="mt-1 text-xs font-bold text-[#a0784b]">{quote.author}</p></div><div className="mt-5 flex items-center justify-between rounded-2xl bg-[#f5f8f6] p-4"><span className="text-sm font-bold text-[#4e6760]">{meditationDone ? 'Mindful pause complete' : 'Box breathing · 2 min'}</span><button onClick={() => meditationSeconds ? setMeditationSeconds(0) : beginMeditation()} className="rounded-xl bg-[#6fa69b] px-3 py-2 text-xs font-bold text-white hover:bg-[#5d9187]">{meditationDone ? 'Reset' : meditationSeconds ? 'Stop' : 'Begin'}</button></div></div>
        <div className="rounded-[24px] bg-white p-6 ring-1 ring-[#ebe8e4]"><div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8c8580]">Sport activity</p><h2 className="mt-2 text-xl font-extrabold text-[#403b37]">Move in a way you enjoy</h2></div><div className="rounded-2xl bg-[#fbe7d8] p-3 text-[#a35f45]"><Dumbbell className="h-5 w-5" /></div></div><div className="mt-4 space-y-2">{suggestedActivities.map((activity) => <div key={activity.name} className="flex items-center gap-3 rounded-xl bg-[#fbfaf8] p-3"><div className={`rounded-lg p-2 ${activity.color}`}><Activity className="h-4 w-4" /></div><div className="flex-1"><p className="text-sm font-bold text-[#514a45]">{activity.name}</p><p className="text-xs text-[#948b84]">{activity.detail}</p></div></div>)}</div><button onClick={logActivity} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#eadfd8] py-2.5 text-sm font-bold text-[#a35f45] hover:bg-[#fff8f3]">{loggedActivity ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{loggedActivity ? 'Activity logged · New suggestions ready' : 'Log an activity'}</button></div>
      </section>
    </div>
  );
};

export default DashboardOverview;
