// Слова страницы «настроение дня».
//
// 🔒 СЛОВАРЬ ЛЕЖИТ В `_lib`, А НЕ В `_data` — И ЭТО НЕ ПРИДИРКА. Папка `_data`
// на этом уровне означает ПОСТ (гейт `check:content` различает их по `meta.ts`),
// и весь публичный слой был бы произведён во «вкладку» с постами. В прошлом
// прогоне это дало 24 нарушения, ни одно из которых не касалось самой страницы.
//
// 🔒 ЯЗЫКИ — ПО ВКЛЮЧЁННОМУ НАБОРУ (правило 4д): это строки ОДНОЙ страницы, а не
// переиспользуемый элемент продукта. Нет ячейки — читатель получит английскую.

export type MoodKey = 'good' | 'plain' | 'bad'

export const MOODS: readonly MoodKey[] = ['good', 'plain', 'bad'] as const

/** Смайлик — машинная часть: он одинаков на всех языках и не переводится. */
export const MOOD_FACE: Record<MoodKey, string> = { good: '🙂', plain: '😐', bad: '🙁' }

export type MoodUi = {
  title: string
  description: string
  lead: string
  faces: Record<MoodKey, string>
  votesToday: string
  thanks: string
  changeHint: string
  noVotes: string
}

const en: MoodUi = {
  title: 'Mood of the day',
  description: 'One tap says how your day is going, and shows how many people feel the same today.',
  lead: 'How is your day? Tap one — you can change your answer any time until midnight.',
  faces: { good: 'Good', plain: 'So-so', bad: 'Bad' },
  votesToday: 'today',
  thanks: 'Your voice is counted.',
  changeHint: 'Tapping another face moves your vote — it does not add a second one.',
  noVotes: 'No one has voted today yet. Be the first.',
}

const ru: MoodUi = {
  title: 'Настроение дня',
  description: 'Одно нажатие говорит, как проходит ваш день, и показывает, сколько людей чувствуют то же самое.',
  lead: 'Как ваш день? Нажмите один — ответ можно менять до полуночи.',
  faces: { good: 'Хорошо', plain: 'Обычно', bad: 'Плохо' },
  votesToday: 'сегодня',
  thanks: 'Ваш голос учтён.',
  changeHint: 'Нажатие на другой смайлик ПЕРЕНОСИТ ваш голос, а не добавляет второй.',
  noVotes: 'Сегодня ещё никто не голосовал. Будьте первым.',
}

const CELLS: Record<string, MoodUi> = { en, ru }

export function moodUi(lang: string): MoodUi {
  return CELLS[lang] ?? en
}
