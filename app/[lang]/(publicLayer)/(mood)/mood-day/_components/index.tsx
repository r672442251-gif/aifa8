import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SUPPORTED_LANGUAGES } from '@/config/translations/translations.config'
import { H1, Lead, Small } from '@/components/ui/typography'
import { moodUi } from '../_lib/mood.i18n'
import { MoodForm } from './mood-form.server'
import { countsForToday } from '@/lib/products/p1/mood-votes'
import { buildAlternates } from '@/lib/seo/alternates'

// Страница «настроение дня» — вход маршрута.
//
// 🔒 СТАТИКА, А НЕ ДИНАМИКА. Ни `cookies()`, ни `headers()`, ни `searchParams`:
// любое из них произвело бы страницу в динамическую, и канон проекта запрещает
// это без двойного согласования. Счётчики живут за счёт ISR — окно объявлено в
// `page.tsx`, а маршрут голосования сбрасывает страницу сразу после записи.
//
// 🔒 «ВАШ ГОЛОС» НЕ ПОКАЗЫВАЕТСЯ, И ЭТО ОСОЗНАННО. Чтобы узнать его, пришлось бы
// прочитать cookie на рендере — то есть сделать страницу динамической ради
// одной строки. Кейс просит показать, СКОЛЬКО людей выбрали то же самое; это и
// показано, а подсказка честно говорит, что повторное нажатие переносит голос.
export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({ lang }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params
  const ui = moodUi(lang)
  // 🔒 СТРАНИЦА ОБЯЗАНА НАЗВАТЬ СВОИ ПЕРЕВОДЫ (поймано гейтом check:seo).
  // Без этого десять языковых версий выглядят для поиска десятью РАЗНЫМИ
  // страницами с одинаковым смыслом — то есть дублями, за которые платят все
  // десять. `buildAlternates` объявляет и canonical, и hreflang, и машинную
  // версию: один вызов вместо трёх решений.
  return {
    title: ui.title,
    description: ui.description,
    alternates: buildAlternates(lang, '/mood-day'),
  }
}

export default async function MoodDayPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!SUPPORTED_LANGUAGES.includes(lang as (typeof SUPPORTED_LANGUAGES)[number])) notFound()

  const ui = moodUi(lang)
  const counts = await countsForToday()
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0)

  return (
    // Метка `data-app-column` обязательна: без неё переключатель ширины в панели
    // молча не действует на эту страницу (`check:layout`).
    <main data-app-column className="px-6 py-[var(--page-py-content)]">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <H1>{ui.title}</H1>
        <Lead>{ui.lead}</Lead>
        <MoodForm lang={lang} ui={ui} counts={counts} />
        <Small>{total === 0 ? ui.noVotes : ui.changeHint}</Small>
      </div>
    </main>
  )
}
