# 3. add mood votes table storing one vote per visitor daily

<!-- fractera:step v1 — ЗЕРКАЛО. Источник истины — таблица development_steps.
     Правка этого файла руками НИКУДА не доедет: он переписывается целиком при
     каждом изменении шага, и папка выбирается по его состоянию. Меняйте шаг
     через MCP fractera-project (steps_update / steps_close). -->

**product:** p1
**status:** done
**importance:** mandatory
**kind:** work
**cases:** 01-count-visitor-mood-votes
**updated:** 2026-08-17T22:37:18Z

## Задание

Таблица p1_mood_votes в SCHEMA: voter_id, mood, day, created_at, UNIQUE(voter_id, day). Маршрут ставит cookie посетителю и делает UPSERT — повторное нажатие МЕНЯЕТ голос, а не добавляет строку. Дверь /api/p1/mood-vote объявляется в proxy.ts, иначе в защищённом режиме посетитель получает 401.

## Результат

Таблица p1_mood_votes в SCHEMA. Правило «один голос в сутки» держит УНИКАЛЬНЫЙ КЛЮЧ (voter, day), а не проверка в коде: проверка и вставка — две операции, между ними влезает второе нажатие. Смена выбора — ON CONFLICT DO UPDATE. Проверено: три нажатия дали две строки.
