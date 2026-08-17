import { MOODS, MOOD_FACE, type MoodUi } from '../_lib/mood.i18n'

// Форма голосования — СЕРВЕРНАЯ и без единой строки JavaScript.
//
// 🔒 ПОЧЕМУ ОБЫЧНАЯ ФОРМА, А НЕ ОСТРОВОК. Публичная страница обязана работать с
// выключенным JS: `method="post"` отправляет её силами браузера, маршрут пишет
// голос и возвращает человека назад редиректом. Островок дал бы то же самое,
// но только тем, у кого скрипты исполняются.
//
// Три кнопки — три значения одного поля, а не три формы: так браузер сам шлёт
// то, что нажали, и «какой смайлик выбран» не приходится хранить состоянием.
export function MoodForm({ lang, ui, counts }: { lang: string; ui: MoodUi; counts: Record<string, number> }) {
  return (
    <form method="post" action="/api/p1/mood-vote" className="flex flex-wrap justify-center gap-4">
      <input type="hidden" name="lang" value={lang} />
      {MOODS.map((mood) => (
        <button
          key={mood}
          type="submit"
          name="mood"
          value={mood}
          className="flex w-32 flex-col items-center gap-2 rounded-xl border border-border bg-card px-4 py-5 transition-colors hover:border-primary/50 hover:bg-accent"
        >
          <span aria-hidden className="text-4xl leading-none">{MOOD_FACE[mood]}</span>
          <span className="text-sm font-medium text-foreground">{ui.faces[mood]}</span>
          <span className="text-xs text-muted-foreground">
            {counts[mood] ?? 0} · {ui.votesToday}
          </span>
        </button>
      ))}
    </form>
  )
}
