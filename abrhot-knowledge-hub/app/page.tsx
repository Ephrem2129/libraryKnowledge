'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../lib/context/AppContext';
import {
  BookOpen, Lightbulb, Search, Users, MessageSquare,
  Sparkles, Globe, Shield, ArrowRight, BookMarked, Star, Zap,
  Library, Heart, ShieldCheck, Briefcase, ChevronRight
} from 'lucide-react';
import { Department } from '../lib/data/staff';
import { Role } from '../lib/context/AppContext';

export default function LandingPage() {
  const { user, login, language, toggleLanguage, t } = useApp();
  const router = useRouter();
  const [showLoginModal, setShowLoginModal] = useState<{ role: Role } | null>(null);
  const [selectedDept, setSelectedDept] = useState<Department>('User Services');

  const handleEnter = (role: Role) => {
    if (role === 'external') {
      login('guest@community.net', 'External Community User', 'external');
      router.push('/dashboard');
    } else if (role === 'admin') {
      // Direct login for admin as requested
      login('abebe.kebede@abrehot.gov.et', 'Administration', 'admin');
      router.push('/dashboard');
    } else {
      setShowLoginModal({ role });
    }
  };

  useEffect(() => {
    if (user) {
      router.replace('/dashboard');
    }
  }, [user, router]);

  const executeLogin = () => {
    if (!showLoginModal) return;
    const role = showLoginModal.role;
    let email = 'mekdes.alemu@abrehot.gov.et'; // Default staff

    if (role === 'staff') {
      if (selectedDept === 'IT Department') email = 'hana.bekele@abrehot.gov.et';
      else if (selectedDept === 'Circulation') email = 'bereket.tadesse@abrehot.gov.et';
      else if (selectedDept === 'User Services') email = 'tigist.hailu@abrehot.gov.et';
    }

    login(email, selectedDept, role);
    router.push('/dashboard');
  };

  const features = [
    { icon: BookOpen, title: t('knowledgeRepoFeature'), desc: t('knowledgeRepoDesc'), color: 'from-amber-500 to-amber-600' },
    { icon: Lightbulb, title: t('lessonsLearnedFeature'), desc: t('lessonsLearnedDesc'), color: 'from-orange-500 to-orange-600' },
    { icon: MessageSquare, title: t('realtimeCollaborationFeature'), desc: t('realtimeCollabDesc'), color: 'from-emerald-500 to-emerald-600' },
    { icon: Search, title: t('smartKnowledgeDiscoveryFeature'), desc: t('smartKnowledgeDesc'), color: 'from-blue-500 to-blue-600' },
    { icon: Users, title: t('expertLocatorFeature'), desc: t('expertLocatorDesc'), color: 'from-purple-500 to-purple-600' },
    { icon: Globe, title: t('amharicLocalizationFeature'), desc: t('amharicLocalizationDesc'), color: 'from-red-500 to-red-600' },
  ];

  const innovations = [
    { icon: Sparkles, title: t('aiPoweredStructuring'), desc: t('aiStructuringDesc') },
    { icon: MessageSquare, title: t('chatKnowledgeConversion'), desc: t('chatConversionDesc') },
    { icon: Zap, title: t('smartRecommendations'), desc: t('smartRecommendationsDesc') },
  ];

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] overflow-x-hidden">
      {/* Navigation bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow">
            <BookMarked className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-amber-900 text-lg font-serif">{t('abrehot_knowledge_hub')}</span>
        </div>
        <div className="flex gap-3">
          <button onClick={() => toggleLanguage()} className="px-3 py-2 text-xs font-bold text-amber-900/60 hover:text-amber-900 transition-colors uppercase">
            {language === 'en' ? 'AM' : 'EN'}
          </button>
          <button onClick={() => handleEnter('external')} className="px-4 py-2 text-sm font-medium text-amber-900 border border-amber-200 rounded-xl hover:bg-amber-50 shadow-sm transition-all whitespace-nowrap">
            {t('communityAccess')}
          </button>
          <button onClick={() => handleEnter('staff')} className="px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-50 rounded-xl border border-amber-200 transition-all">
            {t('staffLogin')}
          </button>
          <button onClick={() => handleEnter('admin')} className="px-4 py-2 text-sm font-medium bg-amber-700 text-white rounded-xl hover:bg-amber-800 transition-all">
            {t('adminLogin')}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pt-20 pb-24 text-center overflow-hidden">
        {/* Background shimmer */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/60 via-[#FFFBF5] to-[#FFFBF5] pointer-events-none" />
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto animate-slide-up">
          {/* Ethiopian Cross / Decorative badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 border border-amber-200 rounded-full text-xs font-medium text-amber-800 mb-8">
            <span className="text-lg">🇪🇹</span>
            {t('abrehot_public_library')} · {t('addis_ababa_ethiopia')}
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-amber-950 font-serif leading-tight mb-6">
            {t('abrehot')}<br />
            <span className="text-amber-700">{t('knowledge_hub')}</span>
          </h1>

          <p className="text-xl text-amber-800/80 mb-4 font-medium">
            {t('preservingKnowledge')}
          </p>
          <p className="text-base text-amber-700/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t('modernKMS')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => handleEnter('external')}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white text-amber-900 font-semibold text-lg rounded-2xl hover:bg-amber-50 border border-amber-200 shadow-md transition-all hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5 text-red-500" />
              {t('enterAsCommunity')}
            </button>
            <button
              onClick={() => handleEnter('staff')}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold text-lg rounded-2xl hover:from-amber-700 hover:to-amber-800 shadow-lg hover:shadow-amber-200/50 transition-all hover:-translate-y-0.5"
            >
              <Users className="w-5 h-5" />
              {t('enterAsStaff')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleEnter('admin')}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-[#2C1810] text-amber-200 font-semibold text-lg rounded-2xl hover:bg-[#3D2418] shadow-lg transition-all hover:-translate-y-0.5"
            >
              <Shield className="w-5 h-5" />
              {t('enterAsAdmin')}
            </button>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { num: '12+', label: t('knowledgeArticlesCount') },
              { num: '15+', label: t('lessonsLearnedCount') },
              { num: '25+', label: t('staffMembersCount') },
              { num: '4', label: t('knowledgeCategoriesCount') },
            ].map(({ num, label }) => (
              <div key={label} className="bg-white/80 rounded-2xl px-4 py-3 border border-amber-100 shadow-sm">
                <p className="text-2xl font-bold text-amber-700 font-serif">{num}</p>
                <p className="text-xs text-amber-600/70 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-widest mb-3">{t('coreFeatures')}</p>
            <h2 className="text-4xl font-bold text-amber-950 font-serif mb-4">{t('everythingYouNeed')}</h2>
            <p className="text-amber-700/70 max-w-xl mx-auto">
              {t('fromCapturing')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="animate-fade-in group bg-white rounded-2xl p-6 border border-amber-100 hover:border-amber-300 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-amber-950 mb-2 font-serif">{title}</h3>
                <p className="text-sm text-amber-700/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="px-6 py-20 bg-gradient-to-br from-[#2C1810] to-[#4A2C1A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(184,134,11,0.15),transparent_50%)]" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" /> {t('aiPoweredInnovation')}
            </div>
            <h2 className="text-4xl font-bold font-serif text-amber-100 mb-4">{t('transformingKnowledge')}</h2>
            <p className="text-amber-300/80 max-w-xl mx-auto">
              {t('simulatedAI')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {innovations.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-bold text-amber-200 mb-2 font-serif">{title}</h3>
                <p className="text-sm text-amber-300/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localization Section */}
      <section className="px-6 py-20 bg-[#FDF6E3]/60">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-4xl mb-4">🇪🇹</p>
          <h2 className="text-4xl font-bold text-amber-950 font-serif mb-4">{t('builtForEthiopia')}</h2>
          <p className="text-amber-700/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            {t('builtForEthiopiaDesc')}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { en: 'Search', am: 'ፈልግ' },
              { en: 'Submit', am: 'አስገባ' },
              { en: 'Knowledge', am: 'እውቀት' },
              { en: 'Library', am: 'ቤተ-መጻሕፍት' },
            ].map(({ en, am }) => (
              <div key={en} className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                <p className="text-sm font-medium text-amber-900">{en}</p>
                <p className="text-lg text-amber-600 mt-1 font-bold">{am}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 text-center bg-white">
        <div className="max-w-2xl mx-auto">
          <Star className="w-12 h-12 text-amber-500 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-amber-950 font-serif mb-4">{t('startExploringKnowledge')}</h2>
          <p className="text-amber-700/70 mb-10">
            {t('joinAbrehot')}
          </p>
          <button
            onClick={() => handleEnter('staff')}
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold text-lg rounded-2xl hover:from-amber-700 hover:to-amber-800 shadow-xl shadow-amber-200/40 transition-all hover:-translate-y-1"
          >
            <BookMarked className="w-6 h-6" />
            {t('startExploringKnowledge')}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Login Selection Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-amber-950/40 backdrop-blur-sm" onClick={() => setShowLoginModal(null)} />
          <div className="relative bg-white rounded-3xl shadow-2xl border border-amber-100 p-8 max-w-sm w-full animate-fade-in">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Library className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-amber-950 font-serif capitalize">{showLoginModal.role} {t('departmentAccess')}</h3>
              <p className="text-sm text-amber-700/60 mt-1 italic">{t('selectDepartment')}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-amber-900/40 uppercase mb-2 tracking-widest">Department</label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value as Department)}
                  className="w-full px-4 py-3.5 bg-amber-50 border border-amber-100 rounded-xl outline-none focus:ring-4 focus:ring-amber-500/10 text-amber-900 font-medium transition-all"
                >
                  <option value="IT Department">{t('itDepartment')}</option>
                  <option value="User Services">{t('userServices')}</option>
                  <option value="Circulation">{t('circulation')}</option>
                </select>
              </div>

              <button
                onClick={executeLogin}
                className="w-full py-4 bg-amber-700 text-white font-bold rounded-xl shadow-lg shadow-amber-700/20 hover:bg-amber-800 transition-all flex items-center justify-center gap-2"
              >
                {t('continueAccess')} <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowLoginModal(null)}
                className="w-full py-2 text-xs font-bold text-amber-700/40 hover:text-amber-700 transition-colors uppercase"
              >
                {t('cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-amber-100 px-6 py-6 text-center bg-[#FFFBF5]">
        <p className="text-xs text-amber-500/60">
          © 2026 {t('abrehot_knowledge_hub')} · {t('abrehot_public_library')} · {t('addis_ababa_ethiopia')}
        </p>
      </footer>
    </div>
  );
}
