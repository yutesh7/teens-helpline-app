'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Search, Video, BookOpen, Info, Phone, User, Smile, 
  ArrowRight, CheckCircle2, Play, Library, Shield,
  Dumbbell, Users, Smartphone, Heart, Apple, Lock,
  ChevronRight, CirclePlay, History, Menu, X, Send, Loader2, MessageSquare
} from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

export default function App() {
  const [activeTab, setActiveTab] = useState<'teens' | 'kids' | 'article' | 'video' | 'search' | 'library' | 'chat' | 'quiz'>('teens');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (tab: any) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-surface-container-lowest font-sans">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-64 bg-surface-container-low flex flex-col border-r border-outline-variant/30 z-50 overflow-y-auto transform transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-primary tracking-tight">Teens Helpline</h1>
            <button className="lg:hidden text-on-surface-variant p-1 -mr-2" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          
          <div className="flex items-center gap-3 mb-8 p-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
              <User size={20} />
            </div>
            <div>
              <p className="font-semibold text-primary text-sm">Health Explorer</p>
              <p className="text-xs text-on-surface-variant">Learning for life</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => handleNavigate('kids')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'kids' 
                  ? 'bg-secondary-container text-on-secondary-container' 
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              <Smile size={18} />
              Kids Section
            </button>
            <button 
              onClick={() => handleNavigate('teens')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                (activeTab === 'teens' || activeTab === 'article')
                  ? 'bg-secondary-container text-on-secondary-container' 
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              <Smile size={18} />
              Teens Section
            </button>
            <button 
              onClick={() => handleNavigate('chat')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'chat' 
                  ? 'bg-secondary-container text-on-secondary-container' 
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              <MessageSquare size={18} />
              Chat Support
            </button>
            <button 
              onClick={() => handleNavigate('search')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'search' 
                  ? 'bg-secondary-container text-on-secondary-container' 
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              <Search size={18} />
              Search
            </button>
            <button 
              onClick={() => handleNavigate('library')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'library' 
                  ? 'bg-secondary-container text-on-secondary-container' 
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              <Library size={18} />
              My Library
            </button>
          </nav>
        </div>
        
        <div className="mt-auto p-6">
           <button onClick={() => handleNavigate('chat')} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary/5 transition-colors">
              <Phone size={16} />
              Emergency Support
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-surface-container-lowest h-screen overflow-hidden">
        {/* Top Navigation */}
        <header className="h-16 lg:h-20 shrink-0 flex items-center justify-between px-4 lg:px-8 border-b border-outline-variant/30 sticky top-0 bg-surface-container-lowest/80 backdrop-blur-md z-30">
          
          <div className="flex items-center gap-3 lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-on-surface">
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold text-primary tracking-tight">Teens Helpline</h1>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => handleNavigate('teens')} className={`hover:text-primary transition-colors ${activeTab === 'teens' ? 'text-primary border-b-2 border-primary py-1' : 'text-on-surface-variant'}`}>Home</button>
            <button onClick={() => handleNavigate('video')} className={`hover:text-primary transition-colors ${activeTab === 'video' ? 'text-primary border-b-2 border-primary py-1' : 'text-on-surface-variant'}`}>Videos</button>
            <button onClick={() => handleNavigate('library')} className={`hover:text-primary transition-colors ${activeTab === 'library' ? 'text-primary border-b-2 border-primary py-1' : 'text-on-surface-variant'}`}>Resources</button>
            <button onClick={() => handleNavigate('article')} className={`hover:text-primary transition-colors ${activeTab === 'article' ? 'text-primary border-b-2 border-primary py-1' : 'text-on-surface-variant'}`}>About</button>
          </nav>

          <div className="flex items-center gap-3 lg:gap-4">
             <ThemeToggle />
             <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={16} />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-9 pr-4 py-2 rounded-full border border-outline-variant text-sm focus:outline-none focus:border-primary w-48 lg:w-64 bg-surface text-on-surface"
                />
             </div>
             <button onClick={() => handleNavigate('search')} className="md:hidden p-2 text-on-surface hover:text-primary transition-colors">
               <Search size={20} />
             </button>
             <button onClick={() => handleNavigate('chat')} className="bg-primary text-white px-4 lg:px-6 py-2 rounded-full font-semibold text-xs lg:text-sm hover:bg-primary/90 transition-colors shadow-ambient hover:shadow-ambient-hover transform hover:-translate-y-0.5 duration-200">
               Emergency Help
             </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'teens' && <TeensDashboard onNavigate={handleNavigate} />}
          {activeTab === 'kids' && <KidsDashboard onNavigate={handleNavigate} />}
          {activeTab === 'article' && <ArticleView onNavigate={handleNavigate} />}
          {activeTab === 'video' && <VideoLibrary />}
          {activeTab === 'search' && <SearchView />}
          {activeTab === 'library' && <LibraryView onNavigate={handleNavigate} />}
          {activeTab === 'chat' && <ChatView />}
          {activeTab === 'quiz' && <QuizView onNavigate={handleNavigate} />}
        </div>
      </main>
    </div>
  );
}

// --- Views ---

function TeensDashboard({ onNavigate }: { onNavigate: (tab: any) => void }) {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const topics: Record<string, { icon: React.ReactNode; title: string; desc: string; detail: string; tips: string[]; color: string; iconColor: string; iconBg: string }> = {
    fitness: {
      icon: <Dumbbell size={32} />, title: 'Physical Fitness',
      desc: 'Workout routines, active living tips, and understanding your body\'s needs.',
      detail: 'Physical activity is one of the most powerful tools for improving your mental health. Exercise releases endorphins, reduces cortisol (the stress hormone), and gives you a sense of achievement. You don\'t need a gym — even a 20-minute walk can lift your mood.',
      tips: ['Aim for at least 60 mins of movement daily', 'Try activities you enjoy — dance, sports, yoga', 'Exercise with a friend to stay motivated'],
      color: 'var(--color-secondary-container)', iconColor: 'text-on-secondary-container', iconBg: 'bg-secondary/20'
    },
    relationships: {
      icon: <Users size={32} />, title: 'Relationships',
      desc: 'Navigating friendships, family dynamics, and healthy boundaries.',
      detail: 'Healthy relationships are built on trust, respect, and open communication. It\'s normal for friendships to change as you grow. Setting boundaries — saying what you\'re comfortable with — is a sign of strength, not weakness. You deserve relationships that make you feel valued.',
      tips: ['Communicate your feelings honestly and kindly', 'It\'s okay to say no and set boundaries', 'If a relationship feels toxic, talk to a trusted adult'],
      color: 'var(--color-tertiary-container)', iconColor: 'text-on-tertiary-container', iconBg: 'bg-tertiary/20'
    },
    digital: {
      icon: <Smartphone size={32} />, title: 'Digital Life & Screen Time',
      desc: 'Balancing online activities, social media impact, and digital detox strategies.',
      detail: 'Social media can be a great tool for connection, but constant comparison and scrolling can hurt your self-esteem. Setting limits on screen time — especially before bed — can dramatically improve your sleep and mood. A healthy digital life means being intentional about how you use technology.',
      tips: ['Set a screen-free hour before bedtime', 'Unfollow accounts that make you feel bad about yourself', 'Take regular breaks using the 20-20-20 rule'],
      color: 'var(--color-primary-container)', iconColor: 'text-on-primary-container', iconBg: 'bg-primary/20'
    }
  };

  if (activeTopic) {
    const topic = topics[activeTopic];
    return (
      <div className="p-4 sm:p-8 max-w-3xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500">
        <button onClick={() => setActiveTopic(null)} className="mb-6 flex items-center gap-2 text-primary font-bold hover:underline">
          <ArrowRight className="rotate-180" size={16} /> Back to Teens Section
        </button>
        <div className="rounded-3xl p-8 mb-8 shadow-ambient border border-outline-variant/10" style={{ background: `linear-gradient(135deg, var(--color-surface), ${topic.color})` }}>
          <div className={`w-20 h-20 rounded-3xl ${topic.iconBg} ${topic.iconColor} flex items-center justify-center mb-6`}>
            {topic.icon}
          </div>
          <h2 className="text-3xl font-bold text-on-surface mb-4">{topic.title}</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">{topic.detail}</p>
        </div>
        <div className="bg-surface rounded-3xl p-8 border border-outline-variant/20 shadow-sm mb-6">
          <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
            <CheckCircle2 size={22} className="text-primary" /> Key Tips
          </h3>
          <ul className="space-y-4">
            {topic.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`w-7 h-7 rounded-full ${topic.iconBg} ${topic.iconColor} flex items-center justify-center text-xs font-bold shrink-0 mt-0.5`}>{i + 1}</span>
                <span className="text-on-surface-variant leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-4">
          <button onClick={() => onNavigate('chat')} className="flex-1 py-4 rounded-2xl bg-primary text-white font-bold shadow-ambient hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
            <MessageSquare size={18} /> Talk to Counselor
          </button>
          <button onClick={() => onNavigate('article')} className="flex-1 py-4 rounded-2xl border border-primary text-primary font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
            <BookOpen size={18} /> Read More
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-outline mb-6">
        <span className="flex items-center gap-1"><Library size={14}/> Health Library</span>
        <ChevronRight size={14} />
        <span className="text-on-surface font-medium">Teens Section</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-start justify-between mb-8 gap-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-on-surface tracking-tight mb-4 leading-tight">
            Teens Mental Health & Support Hub
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
            Access immediate support, mental health resources, and expert guidance designed to help you navigate emotional well-being and find the help you need, when you need it.
          </p>
        </div>
        <div className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full text-sm font-bold shadow-sm self-start">
          Ages 13-17
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button 
          onClick={() => onNavigate('article')}
          className="md:col-span-2 relative h-[320px] md:h-[420px] rounded-2xl overflow-hidden group shadow-ambient hover:shadow-ambient-hover transition-all duration-300 transform hover:-translate-y-1 text-left block w-full"
        >
          <div className="absolute inset-0 bg-secondary">
             <Image 
               src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200"
               alt="Meditation"
               fill
               className="object-cover opacity-80 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-xs font-bold tracking-wider uppercase">Deep Dive</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Mental Wellness</h3>
            <p className="text-base md:text-lg text-white/90 max-w-lg leading-relaxed">
              Understanding stress, anxiety, and building emotional resilience for everyday challenges.
            </p>
          </div>
        </button>

        <div className="flex flex-col gap-6">
          <button
            onClick={() => setActiveTopic('fitness')}
            className="bg-surface rounded-2xl p-6 shadow-ambient hover:shadow-ambient-hover transition-all duration-300 flex-1 flex flex-col justify-center border border-outline-variant/20 text-left hover:-translate-y-1 transform"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container mb-4">
              <Dumbbell size={24} />
            </div>
            <h4 className="text-xl font-bold text-on-surface mb-2">Physical Fitness</h4>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Workout routines, active living tips, and understanding your body's needs.
            </p>
            <span className="text-primary text-sm font-bold mt-3 flex items-center gap-1">Learn more <ArrowRight size={14} /></span>
          </button>

          <button
            onClick={() => setActiveTopic('relationships')}
            className="relative rounded-2xl p-6 shadow-ambient hover:shadow-ambient-hover transition-all duration-300 flex-1 flex flex-col justify-center overflow-hidden group border border-outline-variant/20 text-left hover:-translate-y-1 transform"
          >
            <div className="absolute inset-0 z-0">
               <Image 
                 src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=600"
                 alt="Relationships"
                 fill
                 className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-tertiary-container flex items-center justify-center text-on-tertiary-container mb-4">
                <Users size={24} />
              </div>
              <h4 className="text-xl font-bold text-on-surface mb-2">Relationships</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Navigating friendships, family dynamics, and healthy boundaries.
              </p>
              <span className="text-primary text-sm font-bold mt-3 flex items-center gap-1">Learn more <ArrowRight size={14} /></span>
            </div>
          </button>
        </div>

        <button
          onClick={() => setActiveTopic('digital')}
          className="bg-primary/10 rounded-2xl p-6 shadow-ambient hover:shadow-ambient-hover transition-all duration-300 border border-primary/20 text-left hover:-translate-y-1 transform"
        >
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white mb-4">
            <Smartphone size={24} />
          </div>
          <h4 className="text-xl font-bold text-on-surface mb-2">Digital Life & Screen Time</h4>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Balancing online activities, social media impact, and digital detox strategies.
          </p>
          <span className="text-primary text-sm font-bold mt-3 flex items-center gap-1">Learn more <ArrowRight size={14} /></span>
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button onClick={() => onNavigate('chat')} className="flex items-center gap-3 p-4 rounded-2xl bg-primary text-white font-bold shadow-ambient hover:bg-primary/90 transition-colors">
          <MessageSquare size={20} /> Chat with Counselor
        </button>
        <button onClick={() => onNavigate('quiz')} className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-outline-variant/30 text-on-surface font-bold hover:bg-surface-container transition-colors shadow-sm">
          <CheckCircle2 size={20} className="text-primary" /> Take Stress Quiz
        </button>
        <button onClick={() => onNavigate('video')} className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-outline-variant/30 text-on-surface font-bold hover:bg-surface-container transition-colors shadow-sm">
          <CirclePlay size={20} className="text-primary" /> Watch Videos
        </button>
      </div>
    </div>
  );
}

function ArticleView({ onNavigate }: { onNavigate: (tab: any) => void }) {
  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-outline mb-8">
        <button onClick={() => onNavigate('teens')} className="flex items-center gap-1 hover:text-primary"><Library size={14}/> Health Library</button>
        <ChevronRight size={14} />
        <button onClick={() => onNavigate('teens')} className="hover:text-primary">Teens Section</button>
        <ChevronRight size={14} />
        <span className="text-on-surface font-medium">Mental Wellness — Stress</span>
      </div>

      <div className="bg-primary/5 rounded-full px-3 py-1 text-primary text-xs font-bold inline-flex items-center gap-2 mb-6">
        <Smile size={14} /> Mental Health
      </div>

      <h1 className="text-3xl md:text-5xl font-bold text-on-surface tracking-tight mb-6 leading-tight max-w-3xl">
        Dealing with Stress: A Teen's Guide
      </h1>
      
      <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-3xl mb-8">
        School, friends, family, and the future—it's a lot to juggle. Let's break down what stress is, why it happens, and real strategies you can use to manage it effectively.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <button onClick={() => onNavigate('video')} className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold shadow-ambient hover:shadow-ambient-hover transform hover:-translate-y-0.5 transition-all">
          <CirclePlay size={20} /> Watch Intro Video
        </button>
        <button onClick={() => onNavigate('quiz')} className="flex items-center justify-center gap-2 bg-surface text-primary border border-primary px-6 py-3 rounded-full font-semibold hover:bg-primary/5 transition-colors">
          <BookOpen size={20} /> Take Stress Quiz
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-surface rounded-2xl p-8 shadow-sm border border-outline-variant/20">
             <h3 className="text-2xl font-bold text-on-surface flex items-center gap-3 mb-4">
               <span className="text-primary"><Info size={24} /></span> What Actually is Stress?
             </h3>
             <p className="text-on-surface-variant leading-relaxed mb-6">
               Stress isn't just "in your head"—it's a physical reaction. When you face a challenge or a threat, your body releases hormones like adrenaline and cortisol. This is your "fight or flight" response, designed to keep you safe in an emergency.
             </p>
             <p className="text-on-surface-variant leading-relaxed mb-6">
               A little stress can be good; it helps you focus for a test or run faster in a race. But when the stress switch stays "on" all the time, it can start to make you feel exhausted, irritable, and overwhelmed.
             </p>
           </div>

           <div className="bg-primary rounded-2xl p-8 text-white shadow-ambient relative overflow-hidden">
              <div className="absolute -right-6 -top-6 text-primary-container opacity-50 transform rotate-12">
                 <Shield size={120} />
              </div>
              <h3 className="text-2xl font-bold mb-6 relative z-10">Key Takeaways</h3>
              <ul className="space-y-4 relative z-10">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="shrink-0 text-secondary-container mt-1" size={20} />
                  <span className="text-lg">Stress is a normal physical response, not a personal weakness.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="shrink-0 text-secondary-container mt-1" size={20} />
                  <span className="text-lg">Chronic stress needs active management, not just "toughing it out."</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="shrink-0 text-secondary-container mt-1" size={20} />
                  <span className="text-lg">Small daily habits make a massive difference in your baseline stress levels.</span>
                </li>
              </ul>
           </div>

           <button onClick={() => onNavigate('quiz')} className="w-full bg-surface-container rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-colors text-left">
              <div>
                <p className="text-xs font-bold text-outline uppercase tracking-wider mb-1">Next Step</p>
                <h4 className="text-xl font-bold text-on-surface">Take the Stress Level Quiz</h4>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-sm">
                <ArrowRight size={20} />
              </div>
           </button>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-2xl p-6 shadow-ambient border border-outline-variant/20">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-4">
              <CheckCircle2 size={24} />
            </div>
            <h4 className="text-xl font-bold text-on-surface mb-2">Check Your Stress Level</h4>
            <p className="text-on-surface-variant text-sm mb-6">
              Take a quick, private 5-question quiz to see where your stress levels are today.
            </p>
            <button onClick={() => onNavigate('quiz')} className="w-full bg-secondary text-on-secondary py-3 rounded-xl font-semibold shadow-sm hover:bg-secondary/90 transition-colors">
              Start Quick Quiz
            </button>
          </div>

          <div className="bg-surface rounded-2xl p-6 shadow-ambient border border-outline-variant/20">
            <h4 className="text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
              <Video size={18} /> Related Videos
            </h4>
            <div className="space-y-4">
              {[
                { title: '5-Minute Breathing Exercise', time: '4 mins', img: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=200&h=120&fit=crop' },
                { title: 'Organizing Your Study Space', time: '6 mins', img: 'https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?w=200&h=120&fit=crop' }
              ].map((vid, i) => (
                <button key={i} onClick={() => onNavigate('video')} className="flex gap-3 group w-full text-left">
                  <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0">
                    <Image src={vid.img} alt={vid.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="text-white opacity-80" size={16} />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface leading-tight group-hover:text-primary transition-colors">{vid.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{vid.time}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KidsDashboard({ onNavigate }: { onNavigate: (tab: any) => void }) {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const cardsRef = React.useRef<HTMLDivElement>(null);

  const cards = [
    {
      icon: <Smile size={32}/>,
      title: 'My Mind',
      desc: 'Discover how your thoughts and feelings work together.',
      detail: 'Your mind is incredible! It helps you think, dream, remember, and feel. When you understand how your brain works, you can make better decisions and feel more in control. Try taking slow deep breaths when you feel overwhelmed — it sends a signal to your brain to calm down!',
      tips: ['Notice what makes you feel happy or sad', 'Try counting to 10 when you feel angry', 'Talk to someone you trust when something is bothering you'],
      color: 'var(--color-primary-container)', iconColor: 'text-on-primary-container', iconBg: 'bg-primary/20', exploreColor: 'text-on-primary-container'
    },
    {
      icon: <Heart size={32}/>,
      title: 'Feelings',
      desc: 'Understand your emotions and find safe ways to express them.',
      detail: 'Everyone has feelings — happiness, sadness, anger, fear, and many more! Feelings are not good or bad, they just are. The important thing is how you handle them. Drawing, writing, or talking about your feelings are great ways to express yourself.',
      tips: ['Draw or color how you feel', 'Write in a feelings journal', 'Tell a trusted adult when you feel scared or sad'],
      color: 'var(--color-tertiary-container)', iconColor: 'text-on-tertiary-container', iconBg: 'bg-tertiary/20', exploreColor: 'text-on-tertiary-container'
    },
    {
      icon: <Apple size={32}/>,
      title: 'Healthy Habits',
      desc: 'Fun ways to eat well, sleep tight, and stay active.',
      detail: 'Your body is amazing and it needs good fuel! Eating colorful fruits and veggies, sleeping 9-11 hours, and playing outside every day helps your brain and body grow strong. Small healthy habits add up to big differences!',
      tips: ['Eat a rainbow of fruits and vegetables', 'Get 9-11 hours of sleep every night', 'Play outside or exercise for 60 minutes a day'],
      color: 'var(--color-secondary-container)', iconColor: 'text-on-secondary-container', iconBg: 'bg-secondary/20', exploreColor: 'text-on-secondary-container'
    },
    {
      icon: <Lock size={32}/>,
      title: 'Staying Safe',
      desc: 'Important tips for staying safe at home and outside.',
      detail: 'Staying safe means knowing who to trust and what to do in different situations. You always have the right to say NO if something makes you feel uncomfortable. A trusted adult — like a parent, teacher, or school counselor — is always there to help you.',
      tips: ['Always tell a trusted adult where you are going', 'Never share your personal info online', 'Trust your gut — if something feels wrong, it probably is'],
      color: 'var(--color-error-container)', iconColor: 'text-on-error-container', iconBg: 'bg-error/20', exploreColor: 'text-on-error-container'
    },
  ];

  const visibleCount = 3;
  const maxIndex = cards.length - visibleCount;

  const handleNext = () => setCarouselIndex(i => Math.min(i + 1, maxIndex));
  const handlePrev = () => setCarouselIndex(i => Math.max(i - 1, 0));

  const scrollToCards = () => {
    cardsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (activeCard !== null) {
    const card = cards[activeCard];
    return (
      <div className="p-4 sm:p-8 max-w-3xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500">
        <button onClick={() => setActiveCard(null)} className="mb-6 flex items-center gap-2 text-primary font-bold hover:underline">
          <ArrowRight className="rotate-180" size={16} /> Back to Kids Section
        </button>
        <div className={`rounded-3xl p-8 mb-8 shadow-ambient`} style={{ background: `linear-gradient(135deg, var(--color-surface), ${card.color})` }}>
          <div className={`w-20 h-20 rounded-3xl ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-6`}>
            {card.icon}
          </div>
          <h2 className="text-3xl font-bold text-on-surface mb-4">{card.title}</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">{card.detail}</p>
        </div>
        <div className="bg-surface rounded-3xl p-8 border border-outline-variant/20 shadow-sm">
          <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
            <CheckCircle2 size={22} className="text-primary" /> Quick Tips for You
          </h3>
          <ul className="space-y-4">
            {card.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`w-7 h-7 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center text-xs font-bold shrink-0 mt-0.5`}>{i + 1}</span>
                <span className="text-on-surface-variant leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
        <button onClick={() => onNavigate('chat')} className="mt-8 w-full py-4 rounded-2xl bg-primary text-white font-bold text-lg shadow-ambient hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
          <MessageSquare size={20} /> Talk to Someone
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Section */}
      <div className="bg-primary rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-ambient mb-12 text-center md:text-left">
        <div className="relative z-10 max-w-lg text-white">
          <div className="bg-white/20 inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 md:mb-6 backdrop-blur-sm">
            For Ages 5-10
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Your Safe Space for Emotional Well-being
          </h2>
          <p className="text-base md:text-lg text-on-primary/90 mb-6 md:mb-8 leading-relaxed">
            Explore your feelings, learn how to stay calm, and find ways to feel safe and happy every day.
          </p>
          <button onClick={scrollToCards} className="bg-on-primary text-primary px-8 py-3 rounded-full font-bold shadow-md hover:bg-surface-container-lowest transition-colors w-full sm:w-auto">
            Start Exploring
          </button>
        </div>
        
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 z-10 mt-8 md:mt-0 flex-shrink-0">
           <Image 
             src="https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&q=80&w=600"
             alt="Friendly Bear"
             fill
             className="object-contain rounded-3xl"
           />
        </div>
        
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
           <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full fill-white">
             <path d="M0,0 C30,40 70,60 100,0 L100,100 L0,100 Z" />
           </svg>
        </div>
      </div>

      <div ref={cardsRef} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-2xl sm:text-3xl font-bold text-on-surface">Choose an Adventure</h3>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={carouselIndex === 0}
            className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors disabled:opacity-40"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            disabled={carouselIndex >= maxIndex}
            className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors disabled:opacity-40"
          >
            →
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(calc(-${carouselIndex} * (100% / ${visibleCount} + 0.5rem)))` }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              onClick={() => setActiveCard(i)}
              className="rounded-3xl p-6 shadow-ambient hover:shadow-ambient-hover transition-all duration-300 transform hover:-translate-y-2 cursor-pointer flex flex-col flex-shrink-0 border border-outline-variant/10"
              style={{ background: `linear-gradient(to bottom right, white, ${card.color})`, width: `calc(100% / ${visibleCount} - 1rem)` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-6`}>
                {card.icon}
              </div>
              <h4 className="text-xl font-bold text-on-surface mb-3">{card.title}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">{card.desc}</p>
              <div className={`text-sm font-bold ${card.exploreColor} flex items-center gap-1 mt-auto`}>
                Explore →
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer Area for Kids Dashboard */}
      <div className="border-t border-outline-variant/30 pt-8 mt-16 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-on-surface-variant text-center sm:text-left">
         <p>Teens Helpline &copy; 2026. Built for safe learning.</p>
         <div className="flex gap-4">
            <button className="hover:text-primary">Privacy Policy</button>
            <button onClick={() => onNavigate('article')} className="hover:text-primary">Parents Guide</button>
         </div>
      </div>
    </div>
  );
}

function VideoLibrary() {
  const [activeVideo, setActiveVideo] = useState<{ src: string; title: string } | null>(null);

  if (activeVideo) {
    return (
      <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in zoom-in-95 duration-500">
        <button onClick={() => setActiveVideo(null)} className="mb-6 flex items-center gap-2 text-primary font-bold hover:underline">
          <ArrowRight className="rotate-180" size={16} /> Back to Library
        </button>
        <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-ambient mb-6">
          <iframe 
            key={activeVideo.src}
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${activeVideo.src}?autoplay=1`}
            title={activeVideo.title}
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          />
        </div>
        <h2 className="text-3xl font-bold text-on-surface mb-2">{activeVideo.title}</h2>
        <p className="text-on-surface-variant">Enjoy your video about mental wellness.</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-outline mb-6">
        <span className="flex items-center gap-1"><Library size={14}/> Video Library</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
           <div onClick={() => setActiveVideo({ src: 'GVU_zANtroE', title: 'Understanding Mental Wellness' })} className="relative h-[250px] sm:h-[360px] rounded-2xl overflow-hidden group shadow-ambient cursor-pointer">
              <Image 
                src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=1000"
                alt="Featured Video"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur-sm group-hover:bg-primary transition-colors transform group-hover:scale-110 shadow-lg">
                    <Play size={32} className="ml-1" />
                 </div>
              </div>

              <div className="absolute bottom-0 left-0 p-6 sm:p-8 text-white w-full">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-secondary text-white px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Featured</span>
                  <span className="text-sm font-medium flex items-center gap-1"><CirclePlay size={14} /> 12:45</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">Understanding Mental Wellness</h3>
                <p className="text-white/80 max-w-lg leading-relaxed line-clamp-2">
                  Join Dr. Sarah as she explores the foundations of emotional health and provides practical tools for managing stress.
                </p>
              </div>
           </div>
        </div>

        <div className="bg-primary-fixed/20 rounded-2xl p-6 border border-primary-fixed/50 flex flex-col">
          <h3 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
            <History size={20} className="text-primary" /> Continue Learning
          </h3>
          <div className="space-y-4 flex-1">
             {[
               { title: 'Starting Your Day Right', left: '4 mins left', ytId: 'inpok4MKVLM', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&h=120&fit=crop' },
               { title: 'Mindful Breathing', left: '10 mins left', ytId: 'wfDTp2GogaQ', img: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=200&h=120&fit=crop' }
             ].map((vid, i) => (
               <div key={i} onClick={() => setActiveVideo({ src: vid.ytId, title: vid.title })} className="flex gap-4 group cursor-pointer bg-surface rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0">
                    <Image src={vid.img} alt={vid.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="text-white opacity-80" size={16} />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-bold text-on-surface leading-tight group-hover:text-primary transition-colors">{vid.title}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{vid.left}</p>
                  </div>
               </div>
             ))}
          </div>
          <button className="w-full text-center text-primary font-bold text-sm py-2 hover:bg-primary/5 rounded-lg mt-4 transition-colors">
            View History
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
         <h3 className="text-2xl font-bold text-on-surface">Explore Topics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'How Do We Breathe?', ytId: '8NUxvJS-_0k', desc: 'A simple and fun journey inside the human body — exploring how our lungs and breathing work.', tag: 'Kids', tagColor: 'bg-secondary-container text-on-secondary-container', img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=250&fit=crop', time: '4:52', views: '1.2k' },
          { title: 'Building a Better Plate', ytId: 'xyQY8a-ng6g', desc: 'How the food you eat affects your brain — learn the science behind healthy nutrition choices.', tag: 'Teens', tagColor: 'bg-primary-container text-on-primary-container', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop', time: '4:52', views: '3.4k' },
          { title: 'Anxiety Management', ytId: 'i9Yy68ZlY_Y', desc: 'How to make your stress work for you — science-backed strategies to turn anxiety into focus and energy.', tag: 'Teens', tagColor: 'bg-primary-container text-on-primary-container', img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop', time: '4:30', views: '5.1k' },
        ].map((video, i) => (
          <div key={i} onClick={() => setActiveVideo({ src: video.ytId, title: video.title })} className="group cursor-pointer">
            <div className="relative h-48 rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-ambient transition-shadow">
               <Image src={video.img} alt={video.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                 <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
                    <Play size={24} className="ml-1" />
                 </div>
               </div>
               <div className="absolute top-3 left-3 px-2 py-1 rounded text-xs font-bold shadow-sm backdrop-blur-md bg-white/90">
                 <span className={`inline-block w-2 h-2 rounded-full mr-1 ${video.tag === 'Kids' ? 'bg-secondary' : 'bg-primary'}`}></span>
                 {video.tag}
               </div>
               <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded backdrop-blur-sm">
                 {video.time}
               </div>
            </div>
            <h4 className="text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">{video.title}</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2 mb-3">{video.desc}</p>
            <p className="text-xs text-outline font-medium flex items-center gap-1">
              <Video size={12} /> {video.views} views
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
         <button className="px-8 py-3 rounded-full border border-primary text-primary font-bold hover:bg-primary/5 transition-colors">
            Load More Videos
         </button>
      </div>
    </div>
  );
}

function SearchView() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isSearch: true, query }),
      });
      const data = await response.json();
      if (response.ok) {
        setResult(data.text);
      } else {
        setError(data.error || 'Failed to search');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to search');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-outline mb-6">
        <span className="flex items-center gap-1"><Search size={14}/> Search</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-8">Search Resources</h2>
      
      <form onSubmit={handleSearch} className="relative mb-8 max-w-2xl flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for topics, videos, or articles..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-outline-variant text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface shadow-sm"
            autoFocus
          />
        </div>
        <button type="submit" disabled={loading} className="px-6 py-4 bg-primary text-white rounded-2xl font-semibold shadow-sm hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center min-w-[100px]">
          {loading ? <Loader2 size={20} className="animate-spin" /> : 'Search'}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-error-container text-on-error-container rounded-2xl mb-8 max-w-2xl">
          {error}
        </div>
      )}

      {result && (
        <div className="p-6 bg-surface-container rounded-2xl mb-8 max-w-2xl border border-outline-variant/30 animate-in fade-in duration-500">
          <h3 className="text-xl font-bold text-on-surface mb-4">AI Summary</h3>
          <p className="text-on-surface-variant leading-relaxed whitespace-pre-wrap">{result}</p>
        </div>
      )}
      
      {!result && !loading && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-on-surface">Popular Searches</h3>
          <div className="flex flex-wrap gap-3">
            {['Anxiety', 'Sleep habits', 'Nutrition', 'Digital detox', 'Study tips'].map((term) => (
              <button key={term} onClick={() => setQuery(term)} className="px-4 py-2 rounded-full bg-surface-container border border-outline-variant/30 text-sm font-medium hover:bg-surface-container-high transition-colors">
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ChatView() {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Hi there. I'm an AI counselor here to listen and help you through whatever you're feeling right now. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user' as const, text: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to send');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader');
      const decoder = new TextDecoder();
      
      setMessages([...newMessages, { role: 'model', text: '' }]);
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        
        setMessages(prev => {
          const last = prev[prev.length - 1];
          return [
            ...prev.slice(0, -1),
            { ...last, text: last.text + chunk }
          ];
        });
      }
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'model', text: `Sorry, there was an error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto w-full h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2">
          <MessageSquare size={24} className="text-primary" /> AI Support Chat
        </h2>
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
          AI Assistant
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto bg-surface rounded-t-3xl border border-outline-variant/30 p-6 shadow-sm flex flex-col gap-6">
        <div className="bg-error-container/20 border border-error-container/50 text-on-error-container p-4 rounded-xl text-sm mb-4">
          <strong>Important:</strong> This is an AI assistant, not a human counselor. If you are in immediate danger or experiencing a crisis, please reach out to emergency services or call a helpline.
        </div>
        
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-primary text-white rounded-tr-sm' : 'bg-surface-container border border-outline-variant/20 text-on-surface rounded-tl-sm'}`}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-surface-container p-4 rounded-2xl rounded-tl-sm flex gap-2 items-center">
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="bg-surface border-x border-b border-outline-variant/30 rounded-b-3xl p-4 flex gap-3 shadow-sm">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..." 
          className="flex-1 px-4 py-3 rounded-full border border-outline-variant/50 focus:outline-none focus:border-primary bg-surface-container-lowest"
          disabled={loading}
        />
        <button 
          type="submit" 
          disabled={!input.trim() || loading}
          className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shrink-0 disabled:opacity-50 hover:bg-primary/90 transition-colors"
        >
          <Send size={18} className={loading ? "animate-pulse" : ""} />
        </button>
      </form>
    </div>
  );
}

function LibraryView({ onNavigate }: { onNavigate: (tab: any) => void }) {
  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-outline mb-6">
        <span className="flex items-center gap-1"><Library size={14}/> My Library</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-8">My Saved Resources</h2>
      
      <div className="bg-surface rounded-2xl p-8 border border-outline-variant/20 shadow-sm text-center max-w-2xl mx-auto mt-12">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
          <BookOpen size={32} />
        </div>
        <h3 className="text-2xl font-bold text-on-surface mb-2">Your library is empty</h3>
        <p className="text-on-surface-variant mb-6">
          Save articles and videos here to read or watch them later. Explore the Teens and Kids sections to find interesting topics.
        </p>
        <button 
          onClick={() => onNavigate('teens')}
          className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-md hover:bg-primary/90 transition-colors"
        >
          Explore Resources
        </button>
      </div>
    </div>
  );
}

function QuizView({ onNavigate }: { onNavigate: (tab: any) => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    { text: "How often have you felt overwhelmed by your responsibilities lately?" },
    { text: "How often have you had trouble sleeping or staying asleep?" },
    { text: "How often do you feel easily irritated or angered?" },
    { text: "How often do you feel that you cannot control the important things in your life?" },
    { text: "How often do you find yourself worrying about things you can't control?" }
  ];

  const options = [
    { text: "Never", value: 0 },
    { text: "Sometimes", value: 1 },
    { text: "Often", value: 2 },
    { text: "Always", value: 3 }
  ];

  const handleAnswer = (value: number) => {
    const newScore = score + value;
    if (currentQuestion < questions.length - 1) {
      setScore(newScore);
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScore(newScore);
      setShowResults(true);
    }
  };

  const getResult = () => {
    if (score <= 5) return { level: "Low Stress", msg: "You seem to be managing your stress well! Keep up the healthy habits.", color: "text-secondary", bg: "bg-secondary-container" };
    if (score <= 10) return { level: "Moderate Stress", msg: "You're experiencing some stress. It might be a good idea to try some relaxation techniques or talk to someone.", color: "text-tertiary", bg: "bg-tertiary-container" };
    return { level: "High Stress", msg: "Your stress levels are high. Please consider reaching out to a trusted adult, counselor, or our Chat Support.", color: "text-error", bg: "bg-error-container" };
  };

  if (showResults) {
    const result = getResult();
    return (
      <div className="p-4 sm:p-8 max-w-2xl mx-auto w-full h-full flex items-center justify-center animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-surface rounded-3xl p-8 sm:p-12 shadow-ambient border border-outline-variant/30 text-center w-full">
          <div className={`w-20 h-20 mx-auto rounded-full ${result.bg} ${result.color} flex items-center justify-center mb-6`}>
            <Info size={40} />
          </div>
          <h2 className="text-3xl font-bold text-on-surface mb-4">Quiz Complete</h2>
          <h3 className={`text-2xl font-bold mb-4 ${result.color}`}>{result.level}</h3>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8">{result.msg}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate('article')} className="px-6 py-3 rounded-full border border-primary text-primary font-bold hover:bg-primary/5 transition-colors">
              Back to Article
            </button>
            <button onClick={() => onNavigate('chat')} className="px-6 py-3 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-colors shadow-sm">
              Talk to Counselor
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto w-full h-full flex flex-col justify-center animate-in fade-in duration-500">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-on-surface">Stress Level Check</h2>
        <span className="text-sm font-bold text-outline uppercase tracking-wider">
          Question {currentQuestion + 1} of {questions.length}
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-2 bg-surface-container-high rounded-full mb-12 overflow-hidden">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out" 
          style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-surface rounded-3xl p-8 sm:p-12 shadow-ambient border border-outline-variant/20 mb-8 min-h-[250px] flex flex-col justify-center">
        <h3 className="text-2xl sm:text-3xl font-bold text-on-surface leading-tight text-center">
          {questions[currentQuestion].text}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt, i) => (
          <button 
            key={i}
            onClick={() => handleAnswer(opt.value)}
            className="p-4 rounded-2xl bg-surface-container border border-outline-variant/30 text-on-surface font-bold text-lg hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm transform hover:-translate-y-1"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
