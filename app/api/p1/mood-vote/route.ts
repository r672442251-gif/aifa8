// @api record one visitor mood vote and refresh the page
import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { castVote, isMood } from '@/lib/products/p1/mood-votes'
import { SUPPORTED_LANGUAGES } from '@/config/translations/translations.config'

// Дверь голосования: принимает форму, пишет один голос за сутки и возвращает
// человека на страницу.
//
// 🔒 ПУБЛИЧНАЯ СТРАНИЦА ТРЕБУЕТ ПУБЛИЧНОЙ ДВЕРИ. В защищённом режиме `proxy.ts`
// закрывает `/api/*` для незалогиненных, и форма отвечала бы 401 КАЖДОМУ
// посетителю. Путь назван в `proxy.ts`; в режиме обхода авторизации дефекта не
// видно вовсе — он проявляется только на настоящем сервере.
//
// 🔒 РАБОТАЕТ БЕЗ JAVASCRIPT. Обычная форма `method="post"` и ответ-перенаправление:
// ни одного островка, ни одного запроса из браузера. Канон проекта требует, чтобы
// страница жила с выключенными скриптами, и голосование — не исключение.

/** Как долго живёт метка голосующего: сутки, ровно как правило «раз в день». */
const VOTER_TTL = 60 * 60 * 24

export async function POST(request: NextRequest) {
  const form = await request.formData()
  const lang = String(form.get('lang') ?? 'en')
  const mood = form.get('mood')
  const back = new URL(`/${lang}/mood-day`, request.url)

  // Неизвестное настроение молча возвращаем назад: тело формы приходит снаружи,
  // и подобранное значение не повод отвечать ошибкой человеку, который просто
  // нажал кнопку.
  if (!isMood(mood)) return NextResponse.redirect(back, 303)

  // 🔒 МЕТКА ГОЛОСУЮЩЕГО — СЛУЧАЙНАЯ И НЕ ОПОЗНАЁТ ЧЕЛОВЕКА. Кейс просит «один
  // голос в сутки», а не «узнать посетителя»: адрес или отпечаток браузера дали
  // бы то же правило ценой персональных данных, которых мы не просили.
  const existing = request.cookies.get('p1_voter')?.value
  const voter = existing && /^[a-z0-9]{8,}$/.test(existing)
    ? existing
    : Math.random().toString(36).slice(2) + Date.now().toString(36)

  await castVote(voter, mood)

  // 🔒 СТРАНИЦА ПЕРЕСОБИРАЕТСЯ ЗДЕСЬ, ИНАЧЕ СЧЁТЧИК ВРЁТ (поймано проверкой
  // живьём 2026-08-18). Страница статическая с окном свежести в минуту: без
  // явного сброса человек, только что проголосовавший, видит ПРЕЖНИЕ цифры и
  // решает, что его голос не засчитан. В базе при этом всё правильно — самый
  // неприятный вид расхождения: данные верны, а экран врёт.
  //
  // Сбрасываем ВСЕ языковые версии: счётчик общий на сайт, а страниц десять.
  for (const l of SUPPORTED_LANGUAGES) revalidatePath(`/${l}/mood-day`)

  // 303 — «смотри другой документ»: браузер повторит переход методом GET, и
  // обновление страницы не отправит форму второй раз.
  const res = NextResponse.redirect(back, 303)
  res.cookies.set('p1_voter', voter, {
    maxAge: VOTER_TTL,
    httpOnly: true,
    sameSite: 'lax',
    // На сервере с доменом соединение защищённое; на голом IP флаг сломал бы
    // куку целиком, поэтому он следует протоколу запроса, а не убеждению.
    secure: request.nextUrl.protocol === 'https:',
    path: '/',
  })
  return res
}
