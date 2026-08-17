// Голоса настроения — логика продукта p1, кейс 01-count-visitor-mood-votes.
//
// 🔒 ЛОГИКА ЖИВЁТ ЗДЕСЬ, А НЕ В СТРАНИЦЕ И НЕ В МАРШРУТЕ. Правило четырёх корней
// продукта: `lib/products/<id>/`. Страница показывает, маршрут принимает, а что
// значит «один голос в сутки» — знает один файл, и менять это правило можно в
// одном месте.
import { db } from '@/lib/db'
import type { MoodKey } from '@/app/[lang]/(publicLayer)/(mood)/mood-day/_lib/mood.i18n'

export type MoodCounts = Record<MoodKey, number>

export const MOODS: MoodKey[] = ['good', 'plain', 'bad']

export function isMood(v: unknown): v is MoodKey {
  return typeof v === 'string' && (MOODS as string[]).includes(v)
}

/**
 * День голосования строкой `YYYY-MM-DD`.
 *
 * 🔒 СРАВНИВАЕМ ДНИ, А НЕ ВЫЧИТАЕМ ВРЕМЯ. «Раз в сутки» через «прошло ли 24
 * часа» означало бы, что человек, нажавший вчера в 23:50, не может голосовать
 * сегодня утром — правило зависело бы от часа нажатия, чего кейс не просит.
 */
export function today(): string {
  return new Date().toISOString().slice(0, 10)
}

/** Сколько голосов за каждое настроение СЕГОДНЯ. Ноль — законный ответ. */
export async function countsForToday(): Promise<MoodCounts> {
  const empty: MoodCounts = { good: 0, plain: 0, bad: 0 }
  try {
    const rows = await db
      .prepare('SELECT mood, COUNT(*) AS n FROM p1_mood_votes WHERE day = ? GROUP BY mood')
      .all(today())
    for (const r of rows as { mood: string; n: number }[]) {
      if (isMood(r.mood)) empty[r.mood] = Number(r.n)
    }
  } catch {
    // Таблицы ещё нет (сервер до первой сборки) — счётчики по нулям. Показать
    // страницу без цифр честнее, чем уронить её ошибкой хранилища.
  }
  return empty
}

/** Что выбрал ЭТОТ голосующий сегодня. `null` — ещё не голосовал. */
export async function myVoteToday(voter: string): Promise<MoodKey | null> {
  if (!voter) return null
  try {
    const row = await db
      .prepare('SELECT mood FROM p1_mood_votes WHERE voter = ? AND day = ?')
      .get(voter, today())
    const mood = (row as { mood?: string } | null)?.mood
    return isMood(mood) ? mood : null
  } catch {
    return null
  }
}

/**
 * Записать голос. Повторное нажатие МЕНЯЕТ выбор, а не добавляет новый — это
 * прямое требование кейса.
 *
 * 🔒 ОДНОЙ ОПЕРАЦИЕЙ, А НЕ «ПРОВЕРИТЬ И ВСТАВИТЬ». Между проверкой «голосовал
 * ли» и вставкой влезает второе нажатие — человек с двумя вкладками получил бы
 * два голоса. `ON CONFLICT` перекладывает правило на уникальный ключ, где оно
 * не зависит от порядка выполнения.
 */
export async function castVote(voter: string, mood: MoodKey): Promise<void> {
  await db
    .prepare(
      `INSERT INTO p1_mood_votes (voter, mood, day) VALUES (?, ?, ?)
       ON CONFLICT(voter, day) DO UPDATE SET mood = excluded.mood, voted_at = excluded.voted_at`,
    )
    .run(voter, mood, today())
}
