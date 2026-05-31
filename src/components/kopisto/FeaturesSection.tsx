'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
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

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-sky-50/30 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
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

        {/* Categories with Games Inside */}
        <div className="space-y-10">
          {categories.map((category, catIndex) => {
            const cardText = t.cards[category.key]
            return (
              <motion.div
                key={category.key}
                className={`rounded-3xl overflow-hidden shadow-xl border border-white/50 ${categoryLightBg[category.key]}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              >
                {/* Category Header with Cover Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={category.coverImage}
                    alt={cardText.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

                  {/* Category Title & Description */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-white/25 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{category.topIcon}</span>
                      </div>
                      <h3 className="font-bold text-2xl md:text-3xl drop-shadow-lg">{cardText.title}</h3>
                    </div>
                    <p className="text-white/90 text-sm md:text-base drop-shadow-md">{cardText.description}</p>
                  </div>

                  {/* Games count badge */}
                  <div className="absolute top-4 left-4 bg-white/25 backdrop-blur-sm px-3 py-1.5 rounded-full z-10">
                    <span className="text-white font-bold text-sm">
                      {category.games.length} {isAr ? 'ألعاب' : 'Games'}
                    </span>
                  </div>
                </div>

                {/* Games Grid Inside Category */}
                <div className="p-4 md:p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                    {category.games.map((game, gameIndex) => (
                      <Link key={game.id} href={game.href}>
                        <motion.div
                          className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: gameIndex * 0.05 }}
                        >
                          {/* Game Icon Area */}
                          <div className={`relative bg-gradient-to-br ${categoryGradients[category.key]} p-3 flex items-center justify-center`}>
                            <motion.span
                              className="text-3xl md:text-4xl"
                              whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                              transition={{ duration: 0.3 }}
                            >
                              {game.icon}
                            </motion.span>
                            {/* Tag badge */}
                            {game.tag && (
                              <div className={`absolute top-1 ${isAr ? 'left-1' : 'right-1'} px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                                game.tag === 'Popular' ? 'bg-rose-400 text-white' :
                                game.tag === 'New' ? 'bg-white text-sky-600' :
                                'bg-gray-200 text-gray-600'
                              }`}>
                                {game.tag === 'Popular' ? (isAr ? 'شائع' : 'Popular') :
                                 game.tag === 'New' ? (isAr ? 'جديد' : 'New') : game.tag}
                              </div>
                            )}
                          </div>

                          {/* Game Info */}
                          <div className="p-2.5 md:p-3">
                            <h4 className="font-bold text-sky-900 text-xs md:text-sm leading-tight mb-1 line-clamp-1">
                              {isAr ? game.titleAr : game.titleEn}
                            </h4>
                            <p className="text-sky-600/60 text-[10px] md:text-xs leading-tight mb-2 line-clamp-2">
                              {isAr ? game.descAr : game.descEn}
                            </p>
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[9px] md:text-[10px] px-1.5 py-0.5 rounded-md font-medium ${difficultyColors[game.difficulty]}`}>
                                {difficultyLabels[game.difficulty]}
                              </span>
                              <span className={`w-5 h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-r ${categoryGradients[category.key]} text-white flex items-center justify-center text-[9px] md:text-[10px] shadow-sm`}>
                                ▶
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
