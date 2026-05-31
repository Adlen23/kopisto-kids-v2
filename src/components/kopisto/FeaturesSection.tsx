'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'

interface GameItem {
  id: string
  icon: string
  href: string
  titleAr: string
  titleEn: string
  descAr: string
  descEn: string
  difficulty: 'easy' | 'medium'
  tag?: string
}

interface CategoryData {
  key: 'math' | 'words' | 'science' | 'art'
  coverImage: string
  topIcon: string
  games: GameItem[]
}

const categories: CategoryData[] = [
  {
    key: 'math',
    coverImage: '/math-adventure.jpeg',
    topIcon: '×+',
    games: [
      { id: 'math-runner', icon: '🏃', href: '/play/math-runner', titleAr: 'عدّاء كوبيستو', titleEn: 'Kopisto Runner', descAr: 'اقفز واجمع الإجابة الصحيحة!', descEn: 'Jump and collect the right answer!', difficulty: 'medium', tag: 'Popular' },
      { id: 'math-quiz', icon: '🧮', href: '/play/math-quiz', titleAr: 'تحدي الرياضيات', titleEn: 'Math Quiz', descAr: 'اختبر مهاراتك الحسابية!', descEn: 'Test your math skills!', difficulty: 'medium', tag: 'New' },
      { id: 'number-order', icon: '🔢', href: '/play/number-order', titleAr: 'ترتيب الأرقام', titleEn: 'Number Order', descAr: 'اضغط الأرقام بالترتيب!', descEn: 'Tap numbers in order!', difficulty: 'easy', tag: 'New' },
      { id: 'math-balloon', icon: '🎈', href: '/play/math-balloon', titleAr: 'فقع البالونات', titleEn: 'Balloon Pop', descAr: 'فقع البالون بالإجابة الصحيحة!', descEn: 'Pop the right answer balloon!', difficulty: 'easy', tag: 'New' },
      { id: 'counting', icon: '🔢', href: '/play/counting', titleAr: 'عدّ مع كوبيستو', titleEn: 'Count with Kopisto', descAr: 'تعلّم العد من 1 إلى 20!', descEn: 'Learn counting 1 to 20!', difficulty: 'easy' },
    ],
  },
  {
    key: 'words',
    coverImage: '/word-puzzles.jpeg',
    topIcon: 'A',
    games: [
      { id: 'letter-adventure', icon: '📖', href: '/play/letter-adventure', titleAr: 'مغامرة الحروف', titleEn: 'Letter Adventure', descAr: 'اجمع الحروف بالترتيب!', descEn: 'Collect letters in order!', difficulty: 'medium', tag: 'Popular' },
      { id: 'word-spelling', icon: '✏️', href: '/play/word-spelling', titleAr: 'تهجئة الكلمات', titleEn: 'Word Spelling', descAr: 'رتّب الحروف لتكوين الكلمة!', descEn: 'Arrange letters to spell words!', difficulty: 'medium', tag: 'New' },
      { id: 'arabic-alphabet', icon: '📝', href: '/play/arabic-alphabet', titleAr: 'تعلّم الحروف العربية', titleEn: 'Arabic Alphabet', descAr: 'تعلّم الحروف مع النطق!', descEn: 'Learn letters with pronunciation!', difficulty: 'easy', tag: 'New' },
      { id: 'word-match', icon: '🃏', href: '/play/word-match', titleAr: 'طابق الكلمة والصورة', titleEn: 'Word-Picture Match', descAr: 'طابق الصور مع الكلمات!', descEn: 'Match pictures with words!', difficulty: 'easy', tag: 'New' },
      { id: 'memory', icon: '🧠', href: '/play/memory', titleAr: 'ذاكرة كوبيستو', titleEn: 'Kopisto Memory', descAr: 'اعثر على الأزواج المتشابهة!', descEn: 'Find matching pairs!', difficulty: 'medium' },
    ],
  },
  {
    key: 'science',
    coverImage: '/science-explorer.jpeg',
    topIcon: '🧪',
    games: [
      { id: 'animal-sounds', icon: '🦁', href: '/play/animal-sounds', titleAr: 'أصوات الحيوانات', titleEn: 'Animal Sounds', descAr: 'استمع واختر الحيوان الصحيح!', descEn: 'Listen and pick the right animal!', difficulty: 'easy', tag: 'New' },
      { id: 'solar-system', icon: '🪐', href: '/play/solar-system', titleAr: 'استكشاف المجموعة الشمسية', titleEn: 'Solar System', descAr: 'اكتشف الكواكب ومعلومات مدهشة!', descEn: 'Discover planets and facts!', difficulty: 'medium', tag: 'New' },
      { id: 'color-mix', icon: '🧪', href: '/play/color-mix', titleAr: 'مختبر الألوان', titleEn: 'Color Mixing Lab', descAr: 'امزج الألوان واكتشف جديدة!', descEn: 'Mix colors and discover new ones!', difficulty: 'easy', tag: 'New' },
    ],
  },
  {
    key: 'art',
    coverImage: '/art-creativity.jpeg',
    topIcon: '🖌️',
    games: [
      { id: 'drawing', icon: '🎨', href: '/play/drawing', titleAr: 'لوحة الرسم', titleEn: 'Drawing Canvas', descAr: 'ارسم وابدع بالألوان!', descEn: 'Draw and create with colors!', difficulty: 'easy', tag: 'New' },
      { id: 'pattern-game', icon: '🧩', href: '/play/pattern-game', titleAr: 'تعرّف على النمط', titleEn: 'Pattern Game', descAr: 'ما الذي يأتي بعد في النمط؟', descEn: 'What comes next in the pattern?', difficulty: 'medium', tag: 'New' },
      { id: 'music-piano', icon: '🎹', href: '/play/music-piano', titleAr: 'موسيقى البيانو', titleEn: 'Music Piano', descAr: 'اعزف ألحاناً جميلة!', descEn: 'Play beautiful melodies!', difficulty: 'easy', tag: 'New' },
    ],
  },
]

export default function FeaturesSection() {
  const { t, isAr } = useLanguage()
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
  }

  const difficultyLabels = {
    easy: isAr ? 'سهل' : 'Easy',
    medium: isAr ? 'متوسط' : 'Medium',
  }

  const categoryGradients = {
    math: 'from-sky-500 to-sky-600',
    words: 'from-amber-500 to-orange-500',
    science: 'from-emerald-500 to-teal-600',
    art: 'from-orange-500 to-rose-500',
  }

  const categoryLightBg = {
    math: 'bg-sky-50',
    words: 'bg-amber-50',
    science: 'bg-emerald-50',
    art: 'bg-orange-50',
  }

  const handleCardClick = (key: string) => {
    setExpandedCategory(prev => prev === key ? null : key)
  }

  return (
    <section className="py-16 md:py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="inline-block text-4xl mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🗺️
          </motion.span>
          <h2 className="text-3xl md:text-4xl font-bold text-sky-900 mb-4">
            {t.cards.sectionTitle}
          </h2>
          <p className="text-sky-600/70 text-lg max-w-2xl mx-auto">
            {t.cards.sectionSubtitle}
          </p>
        </motion.div>

        {/* 4 Square Cards with Cover Images */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const cardText = t.cards[category.key]
            const isExpanded = expandedCategory === category.key

            return (
              <div key={category.key} className="lg:col-span-1 col-span-2">
                {/* Category Card - Clickable */}
                <motion.div
                  className="relative rounded-3xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-shadow duration-300 h-[220px] md:h-[280px]"
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => handleCardClick(category.key)}
                >
                  {/* Cover Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={category.coverImage}
                      alt={cardText.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

                  {/* Top Icon Badge */}
                  <div className="absolute top-3 right-3 w-11 h-11 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center z-10">
                    <span className="text-white font-bold text-base">{category.topIcon}</span>
                  </div>

                  {/* Games count badge */}
                  <div className="absolute top-3 left-3 bg-white/25 backdrop-blur-sm px-2.5 py-1 rounded-full z-10">
                    <span className="text-white font-bold text-xs">
                      {category.games.length} {isAr ? 'ألعاب' : 'Games'}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-white z-10">
                    <h3 className="font-bold text-lg md:text-xl mb-1 drop-shadow-md">{cardText.title}</h3>
                    <p className="text-white/85 text-xs md:text-sm leading-relaxed mb-2.5 drop-shadow-sm line-clamp-2">{cardText.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="bg-white/25 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold hover:bg-white/40 transition-colors flex items-center gap-1">
                        {isExpanded
                          ? (isAr ? 'إغلاق' : 'Close')
                          : (isAr ? 'ابدأ الآن' : 'Start Now')
                        }
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          ▾
                        </motion.span>
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Expanded Games Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      className={`rounded-2xl mt-3 p-4 ${categoryLightBg[category.key]} border border-white/60 shadow-lg`}
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      exit={{ opacity: 0, height: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      {/* Games list */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:gap-3">
                        {category.games.map((game, gameIndex) => (
                          <Link key={game.id} href={game.href}>
                            <motion.div
                              className="bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.25, delay: gameIndex * 0.05 }}
                            >
                              {/* Game Icon Row */}
                              <div className={`bg-gradient-to-br ${categoryGradients[category.key]} px-3 py-2.5 flex items-center gap-2`}>
                                <span className="text-xl">{game.icon}</span>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-bold text-white text-[11px] md:text-xs leading-tight truncate">
                                    {isAr ? game.titleAr : game.titleEn}
                                  </h4>
                                </div>
                                {game.tag && (
                                  <span className={`shrink-0 px-1.5 py-0.5 rounded text-[8px] md:text-[9px] font-bold ${
                                    game.tag === 'Popular' ? 'bg-rose-400 text-white' :
                                    game.tag === 'New' ? 'bg-white/90 text-sky-600' :
                                    'bg-gray-200 text-gray-600'
                                  }`}>
                                    {game.tag === 'Popular' ? (isAr ? 'شائع' : 'Hot') :
                                     game.tag === 'New' ? (isAr ? 'جديد' : 'New') : game.tag}
                                  </span>
                                )}
                              </div>

                              {/* Game Desc & Difficulty */}
                              <div className="px-2.5 py-2">
                                <p className="text-sky-600/60 text-[9px] md:text-[10px] leading-tight mb-1.5 line-clamp-2">
                                  {isAr ? game.descAr : game.descEn}
                                </p>
                                <div className="flex items-center justify-between">
                                  <span className={`text-[8px] md:text-[9px] px-1.5 py-0.5 rounded font-medium ${difficultyColors[game.difficulty]}`}>
                                    {difficultyLabels[game.difficulty]}
                                  </span>
                                  <span className={`w-5 h-5 rounded-full bg-gradient-to-r ${categoryGradients[category.key]} text-white flex items-center justify-center text-[8px] shadow-sm`}>
                                    ▶
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
