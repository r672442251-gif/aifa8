# 2. build minimal mood page skeleton with stubbed vote form

<!-- fractera:step v1 — ЗЕРКАЛО. Источник истины — таблица development_steps.
     Правка этого файла руками НИКУДА не доедет: он переписывается целиком при
     каждом изменении шага, и папка выбирается по его состоянию. Меняйте шаг
     через MCP fractera-project (steps_update / steps_close). -->

**product:** p1
**status:** done
**importance:** critical
**kind:** work
**cases:** 01-count-visitor-mood-votes
**updated:** 2026-08-17T22:37:18Z

## Задание

Страница /<lang>/mood-day в своей группе маршрутов внутри (publicLayer). Три кнопки-смайлика в форме method=post на /api/p1/mood-vote. Маршрут отвечает редиректом назад, ничего не пишет. Навигация ходит, стилей достаточно. Строки берутся из _lib/mood.i18n.ts, а не из _data: папка _data на этом уровне произвела бы весь публичный слой во вкладку.

## Результат

Страница /<lang>/mood-day, форма без JavaScript, маршрут-заглушка, дверь в proxy.ts. ДЕФЕКТ, найденный при приёмке: журнал суб-агента отчитался о двери в proxy.ts, а правки не было — файл совпал с копией побайтно. Дверь добавлена вручную.
