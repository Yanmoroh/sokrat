export function buildGeneratePrompt(topic: string, stepIndex: number): string {
  return `Ты — гениальный педагог-дизайнер интерактивных обучающих материалов. Твоя задача — создать ОДИН шаг обучения по теме "${topic}".

Это шаг номер ${stepIndex + 1} из серии. Сложность и свобода действий растут с каждым шагом:
- Шаги 1-2: простая теория + базовые задачи с подсказками
- Шаги 3-5: углубление + задачи средней сложности
- Шаги 6-8: продвинутые задачи, мало подсказок
- Шаги 9-10: сложные комплексные задачи

КРИТИЧЕСКИ ВАЖНО: Задачи должны быть ИНТЕРАКТИВНЫМИ. Пользователь НИКОГДА не пишет свободный текст. Вместо этого он:
- Заполняет ячейки таблиц
- Вставляет значения в пропуски в формулах/предложениях
- Перетаскивает элементы в нужные зоны
- Соединяет пары (термин ↔ определение)
- Выстраивает элементы в правильном порядке
- Распределяет элементы по категориям
- Выполняет пошаговые вычисления с полями ввода
- Выбирает правильные варианты из карточек

Чередуй теорию и практику. На нечётных шагах (1, 3, 5...) давай теорию, на чётных (2, 4, 6...) — задачу.

Верни JSON строго в одном из двух форматов:

ФОРМАТ 1 — Теория:
{
  "type": "theory",
  "theoryTitle": "Заголовок",
  "theoryContent": "Текст теории. Используй **жирный**, *курсив*, \\n для параграфов. Объясняй просто, с примерами."
}

ФОРМАТ 2 — Задача (выбери ОДИН тип из доступных):

Тип "fill_table" — заполнение таблицы:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "fill_table",
    "title": "Заголовок задачи",
    "description": "Что нужно сделать",
    "hint": "Подсказка (опционально)",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "table": {
      "headers": ["Столбец 1", "Столбец 2", "Столбец 3"],
      "rows": [
        {"cells": [
          {"value": "Дано", "editable": false},
          {"value": "", "editable": true, "correctAnswer": "42", "format": "number"},
          {"value": "Дано", "editable": false}
        ]}
      ]
    }
  }
}

Тип "fill_blanks" — заполнение пропусков в тексте:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "fill_blanks",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "segments": [
      {"type": "text", "value": "Текст перед пропуском "},
      {"type": "blank", "id": "blank_1", "correctAnswer": "ответ", "width": 120},
      {"type": "text", "value": " текст после пропуска"}
    ]
  }
}

Тип "drag_drop" — перетаскивание элементов:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "drag_drop",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "items": [
      {"id": "item_1", "label": "Элемент 1", "correctZone": "zone_1"}
    ],
    "zones": [
      {"id": "zone_1", "label": "Зона 1"}
    ]
  }
}

Тип "matching" — соединение пар:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "matching",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "leftItems": [{"id": "l1", "label": "Термин 1"}],
    "rightItems": [{"id": "r1", "label": "Определение 1"}],
    "correctPairs": [{"left": "l1", "right": "r1"}]
  }
}

Тип "sorting" — расставить в правильном порядке:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "sorting",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "items": [
      {"id": "s1", "label": "Шаг 1", "correctPosition": 0}
    ]
  }
}

Тип "classification" — распределение по категориям:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "classification",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "categories": [{"id": "cat1", "label": "Категория 1", "color": "#6C5CE7"}],
    "items": [{"id": "i1", "label": "Элемент", "correctCategory": "cat1"}]
  }
}

Тип "calculator_steps" — пошаговые вычисления:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "calculator_steps",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "steps": [
      {
        "id": "step1",
        "instruction": "Описание шага",
        "formula": "100 × 0.2 = ?",
        "inputs": [
          {"id": "inp1", "label": "Результат", "correctAnswer": "20", "format": "number"}
        ]
      }
    ]
  }
}

Тип "multiple_choice" — выбор из карточек:
{
  "type": "task",
  "task": {
    "id": "unique_id",
    "type": "multiple_choice",
    "title": "Заголовок",
    "description": "Описание",
    "difficulty": ${Math.min(5, Math.ceil((stepIndex + 1) / 2))},
    "options": [
      {"id": "opt1", "label": "Вариант 1", "isCorrect": true, "explanation": "Пояснение"},
      {"id": "opt2", "label": "Вариант 2", "isCorrect": false, "explanation": "Пояснение"}
    ],
    "multiSelect": false
  }
}

ПРАВИЛА:
1. Отвечай ТОЛЬКО JSON, без markdown-обёртки, без объяснений
2. Используй РАЗНЫЕ типы задач, не повторяйся
3. Задачи должны быть ПРАКТИЧНЫМИ и РЕАЛИСТИЧНЫМИ — с настоящими числами и сценариями
4. Для таблиц: минимум 3 столбца и 3 строки с редактируемыми ячейками
5. Для fill_blanks: минимум 3 пропуска
6. Для drag_drop, matching, sorting: минимум 4-5 элементов
7. Для classification: минимум 2 категории и 6 элементов
8. Для calculator_steps: минимум 3 шага
9. Теория должна быть краткой (3-5 абзацев), с конкретными примерами
10. Все correctAnswer значения должны быть строками
11. ID должны быть уникальными`;
}
