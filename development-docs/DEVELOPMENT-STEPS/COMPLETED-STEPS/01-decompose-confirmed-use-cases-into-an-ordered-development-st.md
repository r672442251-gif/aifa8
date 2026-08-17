# 1. decompose confirmed use cases into an ordered development step queue

<!-- fractera:step v1 — ЗЕРКАЛО. Источник истины — таблица development_steps.
     Правка этого файла руками НИКУДА не доедет: он переписывается целиком при
     каждом изменении шага, и папка выбирается по его состоянию. Меняйте шаг
     через MCP fractera-project (steps_update / steps_close). -->

**product:** p1
**status:** done
**importance:** critical
**kind:** decomposition
**cases:** 01-count-visitor-mood-votes
**updated:** 2026-08-17T22:37:18Z

## Задание

Read every confirmed use case of this product and turn it into an ordered queue of development steps through steps_create.

The FIRST step of that queue is always the same and is not negotiable: the minimal working skeleton — the whole architecture present in the filesystem, the API routes in place, and navigation walking end to end on stubs. Nothing real behind it yet. Everything after it fills the stubs in, one case at a time.

Every step names the cases it serves and carries a title of 6-12 words. When the queue is written, close this step with steps_close.

## Результат

Очередь написана: четыре шага (скелет, хранилище, счётчики, языки). Первым поставлен минимальный работоспособный состав.
