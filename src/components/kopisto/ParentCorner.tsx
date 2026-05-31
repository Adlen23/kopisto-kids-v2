'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import {
  BarChart3, BookOpen, Video, Lightbulb, Award,
  MessageCircle, TrendingUp, ShoppingBag, Camera,
  Sparkles, Send, Download, Upload, Play, Star,
  ChevronDown, Clock, BookMarked, Palette, Rocket,
  Calculator, Heart, Brain, Eye, Users, Lock
} from 'lucide-react'

// ========================
// Types
// ========================
type TabId = 'progress' | 'storyCreator' | 'videos' | 'tips' | 'certificates' | 'assistant' | 'weeklyReport' | 'store' | 'memoryBox'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

// ========================
// Tab Configuration
// ========================
const tabConfig: Array<{ id: TabId; icon: React.ReactNode; color: string }> = [
  { id: 'progress', icon: <BarChart3 className="w-4 h-4" />, color: 'from-sky-400 to-sky-600' },
  { id: 'storyCreator', icon: <BookOpen className="w-4 h-4" />, color: 'from-orange-400 to-amber-500' },
  { id: 'videos', icon: <Video className="w-4 h-4" />, color: 'from-rose-400 to-pink-600' },
  { id: 'tips', icon: <Lightbulb className="w-4 h-4" />, color: 'from-yellow-400 to-amber-500' },
  { id: 'certificates', icon: <Award className="w-4 h-4" />, color: 'from-emerald-400 to-teal-600' },
  { id: 'assistant', icon: <MessageCircle className="w-4 h-4" />, color: 'from-violet-400 to-purple-600' },
  { id: 'weeklyReport', icon: <TrendingUp className="w-4 h-4" />, color: 'from-cyan-400 to-sky-600' },
  { id: 'store', icon: <ShoppingBag className="w-4 h-4" />, color: 'from-orange-400 to-red-500' },
  { id: 'memoryBox', icon: <Camera className="w-4 h-4" />, color: 'from-pink-400 to-rose-600' },
]

// ========================
// Mock Data
// ========================
const mockProgress = {
  gamesCompleted: 12,
  skillsLearned: 8,
  readingLevel: 'advanced' as const,
  mathLevel: 'intermediate' as const,
  storiesRead: 7,
  newWords: 15,
  tasksThisWeek: 12,
  badge: 'explorerBadge',
}

const mockWeeklyData = [
  { day: 'sat', minutes: 15 },
  { day: 'sun', minutes: 25 },
  { day: 'mon', minutes: 10 },
  { day: 'tue', minutes: 30 },
  { day: 'wed', minutes: 20 },
  { day: 'thu', minutes: 35 },
  { day: 'fri', minutes: 18 },
]

// ========================
// Main Component
// ========================
export default function ParentCorner() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner
  const [activeTab, setActiveTab] = useState<TabId>('progress')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-sky-50/50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-[20%] text-3xl opacity-20 animate-float-slow">👨‍👩‍👧‍👦</div>
      <div className="absolute top-20 right-[15%] text-2xl opacity-20 animate-float-slow" style={{ animationDelay: '1s' }}>🌟</div>
      <div className="absolute bottom-20 left-[10%] text-3xl opacity-20 animate-float-slow" style={{ animationDelay: '2s' }}>📚</div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-block text-4xl mb-4"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🏡
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-sky-900 mb-4">
            {pc.title}{' '}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              {pc.titleHighlight}
            </span>
          </h2>
          <p className="text-sky-600/70 text-lg max-w-2xl mx-auto">
            {pc.subtitle}
          </p>
        </motion.div>

        {/* Tab Navigation - Desktop */}
        <div className="hidden lg:block mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {tabConfig.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg scale-105`
                    : 'bg-white text-sky-700 hover:bg-sky-50 border border-sky-100 shadow-sm'
                }`}
                whileHover={{ scale: activeTab === tab.id ? 1.05 : 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {tab.icon}
                {pc.tabs[tab.id]}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tab Navigation - Mobile */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-sky-100 shadow-sm"
          >
            <div className="flex items-center gap-2">
              {tabConfig.find(t => t.id === activeTab)?.icon}
              <span className="font-semibold text-sky-700">{pc.tabs[activeTab]}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-sky-400 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mt-2 bg-white rounded-xl border border-sky-100 shadow-lg"
              >
                <div className="p-2 flex flex-col gap-1">
                  {tabConfig.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false) }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                        activeTab === tab.id
                          ? `bg-gradient-to-r ${tab.color} text-white`
                          : 'text-sky-700 hover:bg-sky-50'
                      }`}
                    >
                      {tab.icon}
                      {pc.tabs[tab.id]}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'progress' && <ProgressSection />}
            {activeTab === 'storyCreator' && <StoryCreatorSection />}
            {activeTab === 'videos' && <VideosSection />}
            {activeTab === 'tips' && <TipsSection />}
            {activeTab === 'certificates' && <CertificatesSection />}
            {activeTab === 'assistant' && <AssistantSection />}
            {activeTab === 'weeklyReport' && <WeeklyReportSection />}
            {activeTab === 'store' && <StoreSection />}
            {activeTab === 'memoryBox' && <MemoryBoxSection />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

// ========================
// 1. Progress Section
// ========================
function ProgressSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.progress

  const levelColor = (level: string) => {
    switch (level) {
      case 'advanced': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'intermediate': return 'bg-amber-100 text-amber-700 border-amber-200'
      default: return 'bg-sky-100 text-sky-700 border-sky-200'
    }
  }

  const levelLabel = (level: string) => {
    switch (level) {
      case 'advanced': return pc.advanced
      case 'intermediate': return pc.intermediate
      default: return pc.beginner
    }
  }

  const stats = [
    { icon: <Rocket className="w-5 h-5" />, value: mockProgress.gamesCompleted, label: pc.gamesCompleted, color: 'from-sky-400 to-sky-600' },
    { icon: <Star className="w-5 h-5" />, value: mockProgress.skillsLearned, label: pc.skillsLearned, color: 'from-amber-400 to-amber-600' },
    { icon: <BookOpen className="w-5 h-5" />, value: mockProgress.storiesRead, label: pc.storiesRead, color: 'from-emerald-400 to-emerald-600' },
    { icon: <Sparkles className="w-5 h-5" />, value: mockProgress.newWords, label: pc.newWords, color: 'from-violet-400 to-purple-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Child info card */}
      <motion.div
        className="bg-gradient-to-r from-sky-500 to-sky-600 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">👦</span>
            <div>
              <h3 className="text-xl md:text-2xl font-bold">{isAr ? 'أحمد' : 'Ahmed'}</h3>
              <p className="text-white/80 text-sm">
                {mockProgress.tasksThisWeek} {pc.tasksThisWeek}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 w-fit">
            <span className="text-lg">🏅</span>
            <span className="font-semibold">{pc.badge}: {pc.explorerBadge}</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm hover:shadow-md transition-shadow text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-white bg-gradient-to-br ${stat.color} mb-3 shadow-md`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-sky-900">{stat.value}</div>
            <div className="text-xs text-sky-500 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Level Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div
          className="bg-white rounded-2xl p-5 border border-sky-100 shadow-sm"
          initial={{ opacity: 0, x: isAr ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white shadow-md">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sky-900">{pc.readingLevel}</div>
              <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full border ${levelColor(mockProgress.readingLevel)}`}>
                {levelLabel(mockProgress.readingLevel)}
              </span>
            </div>
          </div>
          <div className="bg-sky-50 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500"
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>

        <motion.div
          className="bg-white rounded-2xl p-5 border border-sky-100 shadow-sm"
          initial={{ opacity: 0, x: isAr ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white shadow-md">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sky-900">{pc.mathLevel}</div>
              <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full border ${levelColor(mockProgress.mathLevel)}`}>
                {levelLabel(mockProgress.mathLevel)}
              </span>
            </div>
          </div>
          <div className="bg-sky-50 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-600"
              initial={{ width: 0 }}
              animate={{ width: '60%' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ========================
// 2. Story Creator Section
// ========================
function StoryCreatorSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.storyCreator
  const [childName, setChildName] = useState('')
  const [childAge, setChildAge] = useState('')
  const [hobbies, setHobbies] = useState('')
  const [story, setStory] = useState('')
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!childName || !childAge || !hobbies) return
    setGenerating(true)
    setError('')
    setStory('')

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName,
          childAge,
          hobbies,
          language: isAr ? 'ar' : 'en',
        }),
      })
      const data = await res.json()
      if (data.error) {
        setError(pc.errorGenerate)
      } else {
        setStory(data.story)
      }
    } catch {
      setError(pc.errorGenerate)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        className="bg-white rounded-3xl p-6 md:p-8 border border-sky-100 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
            <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-sky-800 mb-2">{pc.childName}</label>
            <input
              type="text"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder={pc.childNamePlaceholder}
              className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sky-900 placeholder:text-sky-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-sky-800 mb-2">{pc.childAge}</label>
            <input
              type="text"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              placeholder={pc.childAgePlaceholder}
              className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sky-900 placeholder:text-sky-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-sky-800 mb-2">{pc.hobbies}</label>
            <input
              type="text"
              value={hobbies}
              onChange={(e) => setHobbies(e.target.value)}
              placeholder={pc.hobbiesPlaceholder}
              className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-sky-900 placeholder:text-sky-300"
            />
          </div>
        </div>

        <motion.button
          onClick={handleGenerate}
          disabled={generating || !childName || !childAge || !hobbies}
          className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
            generating || !childName || !childAge || !hobbies
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600'
          }`}
          whileHover={!generating && childName && childAge && hobbies ? { scale: 1.02 } : {}}
          whileTap={!generating && childName && childAge && hobbies ? { scale: 0.98 } : {}}
        >
          {generating ? (
            <>
              <motion.div
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
              {pc.generating}
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              {pc.generate}
            </>
          )}
        </motion.button>

        {error && (
          <motion.div
            className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}
      </motion.div>

      {/* Story Result */}
      {story && (
        <motion.div
          className="bg-white rounded-3xl p-6 md:p-8 border-2 border-orange-200 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-bold text-sky-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" />
              {pc.storyResult}
            </h4>
            <motion.button
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-xl font-semibold text-sm shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              {pc.downloadPdf}
            </motion.button>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100 max-h-96 overflow-y-auto">
            <div className="text-sky-900 leading-relaxed whitespace-pre-wrap text-sm md:text-base" dir={isAr ? 'rtl' : 'ltr'}>
              {story}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ========================
// 3. Videos Section
// ========================
function VideosSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.videos

  const videoTypes = [
    {
      title: pc.encouragement,
      desc: pc.encouragementDesc,
      icon: <Heart className="w-8 h-8" />,
      color: 'from-rose-400 to-pink-600',
      emoji: '💪',
    },
    {
      title: pc.birthday,
      desc: pc.birthdayDesc,
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-amber-400 to-orange-500',
      emoji: '🎂',
    },
    {
      title: pc.motivational,
      desc: pc.motivationalDesc,
      icon: <Rocket className="w-8 h-8" />,
      color: 'from-sky-400 to-cyan-600',
      emoji: '🚀',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Upload area */}
      <motion.div
        className="bg-white rounded-3xl p-6 md:p-8 border border-sky-100 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center text-white shadow-lg">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
            <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
          </div>
        </div>

        <div className="border-2 border-dashed border-sky-200 rounded-2xl p-8 text-center hover:border-sky-400 transition-colors cursor-pointer bg-sky-50/50">
          <Upload className="w-10 h-10 mx-auto text-sky-400 mb-3" />
          <p className="text-sky-600 font-semibold mb-1">{pc.uploadPhoto}</p>
          <p className="text-sky-400 text-sm">{pc.uploadPlaceholder}</p>
        </div>
      </motion.div>

      {/* Video Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {videoTypes.map((video, i) => (
          <motion.div
            key={video.title}
            className="bg-white rounded-2xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-lg transition-all group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`bg-gradient-to-br ${video.color} p-6 text-white relative`}>
              <div className="absolute top-3 end-3">
                <span className="bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold">{pc.comingSoon}</span>
              </div>
              <span className="text-4xl block mb-2">{video.emoji}</span>
              <div className="opacity-40 group-hover:opacity-0 transition-opacity">
                <Play className="w-12 h-12" />
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-sky-900 mb-1">{video.title}</h4>
              <p className="text-sky-500/70 text-sm mb-3">{video.desc}</p>
              <button
                className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-400 font-semibold text-sm cursor-not-allowed flex items-center justify-center gap-2"
                disabled
              >
                <Lock className="w-4 h-4" />
                {pc.comingSoon}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ========================
// 4. Tips Section
// ========================
function TipsSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.tips

  const tipsData = [
    { title: pc.tip1, desc: pc.tip1Desc, icon: <BookOpen className="w-5 h-5" />, color: 'from-sky-400 to-sky-600', emoji: '📖' },
    { title: pc.tip2, desc: pc.tip2Desc, icon: <Eye className="w-5 h-5" />, color: 'from-amber-400 to-orange-500', emoji: '📱' },
    { title: pc.tip3, desc: pc.tip3Desc, icon: <Heart className="w-5 h-5" />, color: 'from-rose-400 to-pink-600', emoji: '💪' },
    { title: pc.tip4, desc: pc.tip4Desc, icon: <Calculator className="w-5 h-5" />, color: 'from-emerald-400 to-teal-600', emoji: '🔢' },
    { title: pc.tip5, desc: pc.tip5Desc, icon: <Brain className="w-5 h-5" />, color: 'from-violet-400 to-purple-600', emoji: '🧘' },
    { title: pc.tip6, desc: pc.tip6Desc, icon: <Palette className="w-5 h-5" />, color: 'from-pink-400 to-rose-600', emoji: '🎨' },
    { title: pc.tip7, desc: pc.tip7Desc, icon: <Eye className="w-5 h-5" />, color: 'from-cyan-400 to-sky-600', emoji: '🎯' },
    { title: pc.tip8, desc: pc.tip8Desc, icon: <Users className="w-5 h-5" />, color: 'from-orange-400 to-amber-600', emoji: '🤗' },
  ]

  const [expandedTip, setExpandedTip] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <motion.div
        className="flex items-center gap-3 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-white shadow-lg">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
          <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tipsData.map((tip, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl border border-sky-100 shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setExpandedTip(expandedTip === i ? null : i)}
          >
            <div className={`bg-gradient-to-br ${tip.color} p-4 flex items-start justify-between`}>
              <span className="text-2xl">{tip.emoji}</span>
              <div className="flex items-center gap-1 text-white/80 text-xs">
                <Clock className="w-3 h-3" />
                1 {pc.minuteRead}
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-sky-900 text-sm mb-2 leading-tight">{tip.title}</h4>
              <AnimatePresence>
                {expandedTip === i ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sky-600/80 text-xs leading-relaxed">{tip.desc}</p>
                  </motion.div>
                ) : (
                  <motion.p
                    className="text-sky-400 text-xs"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {pc.readMore}...
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ========================
// 5. Certificates Section
// ========================
function CertificatesSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.certificates
  const [childName, setChildName] = useState(isAr ? 'أحمد' : 'Ahmed')
  const [selectedCert, setSelectedCert] = useState<number>(0)

  const certificates = [
    {
      title: pc.bestReader,
      desc: pc.bestReaderDesc,
      icon: '📚',
      color: 'from-sky-400 to-sky-600',
      borderColor: 'border-sky-300',
      bgGradient: 'from-sky-50 via-white to-sky-50',
    },
    {
      title: pc.mathChampion,
      desc: pc.mathChampionDesc,
      icon: '🏆',
      color: 'from-amber-400 to-orange-500',
      borderColor: 'border-amber-300',
      bgGradient: 'from-amber-50 via-white to-amber-50',
    },
    {
      title: pc.scienceExplorer,
      desc: pc.scienceExplorerDesc,
      icon: '🔬',
      color: 'from-emerald-400 to-teal-600',
      borderColor: 'border-emerald-300',
      bgGradient: 'from-emerald-50 via-white to-emerald-50',
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        className="flex items-center gap-3 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white shadow-lg">
          <Award className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
          <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
        </div>
      </motion.div>

      {/* Name input */}
      <motion.div
        className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm flex flex-col sm:flex-row gap-3 items-end"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex-1 w-full">
          <label className="block text-sm font-semibold text-sky-800 mb-2">{pc.childName}</label>
          <input
            type="text"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder={pc.childNamePlaceholder}
            className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-sky-900 placeholder:text-sky-300"
          />
        </div>
      </motion.div>

      {/* Certificate selector and preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Certificate list */}
        <div className="space-y-3">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              className={`rounded-2xl p-4 cursor-pointer transition-all ${
                selectedCert === i
                  ? `bg-gradient-to-r ${cert.color} text-white shadow-lg`
                  : 'bg-white border border-sky-100 shadow-sm hover:shadow-md'
              }`}
              initial={{ opacity: 0, x: isAr ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedCert(i)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cert.icon}</span>
                <div className="flex-1">
                  <h4 className={`font-bold ${selectedCert === i ? 'text-white' : 'text-sky-900'}`}>{cert.title}</h4>
                  <p className={`text-sm ${selectedCert === i ? 'text-white/80' : 'text-sky-500/70'}`}>{cert.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Preview */}
        <motion.div
          className={`bg-gradient-to-br ${certificates[selectedCert].bgGradient} rounded-2xl border-2 ${certificates[selectedCert].borderColor} p-6 md:p-8 shadow-lg relative overflow-hidden`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          key={selectedCert}
        >
          {/* Decorative corners */}
          <div className="absolute top-4 start-4 w-8 h-8 border-t-3 border-s-3 border-sky-300/50 rounded-tl-lg" />
          <div className="absolute top-4 end-4 w-8 h-8 border-t-3 border-e-3 border-sky-300/50 rounded-tr-lg" />
          <div className="absolute bottom-4 start-4 w-8 h-8 border-b-3 border-s-3 border-sky-300/50 rounded-bl-lg" />
          <div className="absolute bottom-4 end-4 w-8 h-8 border-b-3 border-e-3 border-sky-300/50 rounded-br-lg" />

          <div className="text-center relative z-10">
            <div className="text-5xl mb-3">{certificates[selectedCert].icon}</div>
            <div className="text-sky-400 text-sm font-semibold mb-2">★ ★ ★ ★ ★</div>
            <h4 className="text-lg font-bold text-sky-900 mb-1">{certificates[selectedCert].title}</h4>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-sky-300 to-transparent mx-auto my-3" />
            <p className="text-2xl font-bold text-sky-800 mb-1">{childName || (isAr ? 'اسم الطفل' : 'Child Name')}</p>
            <p className="text-sky-500/70 text-sm">Kopisto © 2026</p>
          </div>

          <motion.button
            className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold shadow-lg flex items-center justify-center gap-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download className="w-5 h-5" />
            {pc.download}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

// ========================
// 6. AI Assistant Section
// ========================
function AssistantSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.assistant
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: pc.welcome },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }))
      const res = await fetch('/api/parent-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          language: isAr ? 'ar' : 'en',
          history,
        }),
      })
      const data = await res.json()
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: pc.errorReply }])
      }
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: pc.errorReply }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      className="bg-white rounded-3xl border border-sky-100 shadow-lg overflow-hidden flex flex-col"
      style={{ height: '550px' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-500 to-purple-600 p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold">{pc.title}</h3>
            <p className="text-white/80 text-xs">{pc.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white rounded-br-md'
                  : 'bg-sky-50 text-sky-900 rounded-bl-md border border-sky-100'
              }`}
              dir={isAr ? 'rtl' : 'ltr'}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div
            className="flex justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-sky-50 rounded-2xl rounded-bl-md px-4 py-3 border border-sky-100 flex items-center gap-2">
              <motion.div
                className="flex gap-1"
              >
                {[0, 1, 2].map((dot) => (
                  <motion.div
                    key={dot}
                    className="w-2 h-2 bg-sky-400 rounded-full"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: dot * 0.15 }}
                  />
                ))}
              </motion.div>
              <span className="text-sky-500 text-sm">{pc.thinking}</span>
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-sky-100 bg-sky-50/50">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={pc.placeholder}
            className="flex-1 px-4 py-3 rounded-xl border border-sky-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-sm text-sky-900 placeholder:text-sky-300"
            disabled={isLoading}
          />
          <motion.button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`px-4 py-3 rounded-xl font-bold text-white shadow-md flex items-center justify-center transition-all ${
              isLoading || !input.trim()
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700'
            }`}
            whileHover={!isLoading && input.trim() ? { scale: 1.05 } : {}}
            whileTap={!isLoading && input.trim() ? { scale: 0.95 } : {}}
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// ========================
// 7. Weekly Report Section
// ========================
function WeeklyReportSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.weeklyReport

  const maxMinutes = Math.max(...mockWeeklyData.map(d => d.minutes))

  const summaryStats = [
    { value: 5, label: pc.gamesThisWeek, icon: <Rocket className="w-5 h-5" />, color: 'from-sky-400 to-sky-600' },
    { value: 12, label: pc.wordsThisWeek, icon: <BookOpen className="w-5 h-5" />, color: 'from-amber-400 to-amber-600' },
    { value: 40, label: pc.minutesThisWeek, icon: <Clock className="w-5 h-5" />, color: 'from-emerald-400 to-teal-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="bg-white rounded-2xl p-5 border border-sky-100 shadow-sm text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-white bg-gradient-to-br ${stat.color} mb-3 shadow-md`}>
              {stat.icon}
            </div>
            <div className="text-3xl font-bold text-sky-900">{stat.value}</div>
            <div className="text-sm text-sky-500/70 mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Bar Chart */}
      <motion.div
        className="bg-white rounded-3xl p-6 border border-sky-100 shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-sky-600 flex items-center justify-center text-white shadow-md">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-bold text-sky-900">{pc.dailyActivity}</h4>
        </div>

        <div className="flex items-end justify-between gap-2 sm:gap-3 h-48 px-2">
          {mockWeeklyData.map((day, i) => {
            const heightPercent = maxMinutes > 0 ? (day.minutes / maxMinutes) * 100 : 0
            const dayKey = day.day as keyof typeof pc
            return (
              <div key={day.day} className="flex flex-col items-center flex-1 gap-2">
                <span className="text-xs font-bold text-sky-700">{day.minutes}</span>
                <div className="w-full bg-sky-50 rounded-t-lg relative" style={{ height: '140px' }}>
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-500 to-sky-400 rounded-t-lg"
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPercent}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                  />
                </div>
                <span className="text-xs text-sky-500 font-medium">{pc[dayKey]}</span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

// ========================
// 8. Store Section
// ========================
function StoreSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.store

  const products = [
    { title: pc.product1, desc: pc.product1Desc, icon: '🎨', color: 'from-pink-400 to-rose-600' },
    { title: pc.product2, desc: pc.product2Desc, icon: '📖', color: 'from-sky-400 to-sky-600' },
    { title: pc.product3, desc: pc.product3Desc, icon: '🃏', color: 'from-amber-400 to-orange-500' },
    { title: pc.product4, desc: pc.product4Desc, icon: '🧸', color: 'from-emerald-400 to-teal-600' },
    { title: pc.product5, desc: pc.product5Desc, icon: '🌟', color: 'from-violet-400 to-purple-600' },
    { title: pc.product6, desc: pc.product6Desc, icon: '📝', color: 'from-cyan-400 to-sky-600' },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        className="flex items-center gap-3 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white shadow-lg">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
          <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-lg transition-all group relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            {/* Coming Soon Badge */}
            <div className="absolute top-3 end-3 z-10">
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                {pc.comingSoon}
              </span>
            </div>

            <div className={`bg-gradient-to-br ${product.color} p-6 text-white`}>
              <span className="text-4xl">{product.icon}</span>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-sky-900 mb-1">{product.title}</h4>
              <p className="text-sky-500/70 text-sm mb-3">{product.desc}</p>
              <button
                className="w-full py-2.5 rounded-xl bg-sky-50 text-sky-600 font-semibold text-sm hover:bg-sky-100 transition-colors flex items-center justify-center gap-2 border border-sky-200"
              >
                <Sparkles className="w-4 h-4" />
                {pc.notify}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ========================
// 9. Memory Box Section
// ========================
function MemoryBoxSection() {
  const { t, isAr } = useLanguage()
  const pc = t.parentCorner.memoryBox
  const [uploadedItems, setUploadedItems] = useState<Array<{ type: string; name: string; emoji: string }>>([
    { type: 'photo', name: isAr ? 'أحمد في الحديقة' : 'Ahmed in the park', emoji: '📷' },
    { type: 'drawing', name: isAr ? 'رسمة كوبيستو' : 'Kopisto drawing', emoji: '🎨' },
    { type: 'achievement', name: isAr ? 'شهادة أفضل قارئ' : 'Best Reader Certificate', emoji: '🏆' },
    { type: 'photo', name: isAr ? 'أول يوم دراسي' : 'First school day', emoji: '📷' },
    { type: 'story', name: isAr ? 'قصة المغامرة' : 'Adventure Story', emoji: '📖' },
  ])

  const uploadTypes = [
    { type: 'photo', label: pc.uploadPhoto, icon: <Camera className="w-5 h-5" />, color: 'from-sky-400 to-sky-600' },
    { type: 'drawing', label: pc.uploadDrawing, icon: <Palette className="w-5 h-5" />, color: 'from-pink-400 to-rose-600' },
    { type: 'achievement', label: pc.uploadAchievement, icon: <Award className="w-5 h-5" />, color: 'from-amber-400 to-orange-500' },
  ]

  const categories = [
    { label: pc.photos, count: 2, emoji: '📷', color: 'bg-sky-100 text-sky-700' },
    { label: pc.drawings, count: 1, emoji: '🎨', color: 'bg-pink-100 text-pink-700' },
    { label: pc.achievements, count: 1, emoji: '🏆', color: 'bg-amber-100 text-amber-700' },
    { label: pc.stories, count: 1, emoji: '📖', color: 'bg-emerald-100 text-emerald-700' },
  ]

  const handleUpload = (type: string) => {
    const emojiMap: Record<string, string> = { photo: '📷', drawing: '🎨', achievement: '🏆' }
    const nameMap: Record<string, string> = {
      photo: isAr ? 'صورة جديدة' : 'New Photo',
      drawing: isAr ? 'رسمة جديدة' : 'New Drawing',
      achievement: isAr ? 'إنجاز جديد' : 'New Achievement',
    }
    setUploadedItems(prev => [...prev, { type, name: nameMap[type], emoji: emojiMap[type] }])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="flex items-center gap-3 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center text-white shadow-lg">
          <Camera className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-sky-900">{pc.title}</h3>
          <p className="text-sky-500/70 text-sm">{pc.subtitle}</p>
        </div>
      </motion.div>

      {/* Upload buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {uploadTypes.map((uploadType, i) => (
          <motion.button
            key={uploadType.type}
            onClick={() => handleUpload(uploadType.type)}
            className="bg-white rounded-2xl p-4 border-2 border-dashed border-sky-200 hover:border-sky-400 transition-all flex flex-col items-center gap-2 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${uploadType.color} flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-shadow`}>
              {uploadType.icon}
            </div>
            <span className="font-semibold text-sky-800 text-sm">{uploadType.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Memory Book Preview */}
      <motion.div
        className="bg-gradient-to-br from-pink-50 via-white to-sky-50 rounded-3xl border-2 border-pink-200 p-6 md:p-8 shadow-lg relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="absolute top-4 start-4 w-10 h-10 border-t-3 border-s-3 border-pink-300/50 rounded-tl-lg" />
        <div className="absolute top-4 end-4 w-10 h-10 border-t-3 border-e-3 border-pink-300/50 rounded-tr-lg" />
        <div className="absolute bottom-4 start-4 w-10 h-10 border-b-3 border-s-3 border-pink-300/50 rounded-bl-lg" />
        <div className="absolute bottom-4 end-4 w-10 h-10 border-b-3 border-e-3 border-pink-300/50 rounded-br-lg" />

        <div className="text-center mb-6 relative z-10">
          <span className="text-4xl block mb-2">📖</span>
          <h4 className="text-2xl font-bold text-sky-900">{pc.memoryBook}</h4>
          <p className="text-sky-500/70 text-sm mt-1">{pc.preview}</p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              className="bg-white rounded-xl p-3 text-center border border-sky-100 shadow-sm"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.05 }}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <div className="font-bold text-sky-900 text-sm mt-1">{cat.count}</div>
              <div className="text-xs text-sky-500">{cat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Uploaded items list */}
        <div className="bg-white/80 rounded-2xl p-4 mb-4 max-h-48 overflow-y-auto">
          <h5 className="font-bold text-sky-900 text-sm mb-3">{pc.memories} ({uploadedItems.length})</h5>
          <div className="space-y-2">
            {uploadedItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 p-2 bg-sky-50 rounded-lg"
                initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span>{item.emoji}</span>
                <span className="text-sm text-sky-700 font-medium">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold shadow-lg flex items-center justify-center gap-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles className="w-5 h-5" />
            {pc.createMemoryBook}
          </motion.button>
          <motion.button
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold shadow-lg flex items-center justify-center gap-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download className="w-5 h-5" />
            {pc.downloadPdf}
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
