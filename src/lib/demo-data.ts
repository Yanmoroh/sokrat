import { LessonStep } from "@/types/tasks";

export const DEMO_STEPS: LessonStep[] = [
  // Step 1: Theory
  {
    type: "theory",
    theoryTitle: "Что такое дебет и кредит?",
    theoryContent:
      "**Дебет** и **кредит** — это два фундаментальных понятия бухгалтерского учёта.\\n" +
      "**Дебет** (от лат. debet — «он должен») — это левая сторона бухгалтерского счёта. Дебет показывает *увеличение* активов или *уменьшение* обязательств.\\n" +
      "**Кредит** (от лат. credit — «он верит») — это правая сторона бухгалтерского счёта. Кредит показывает *уменьшение* активов или *увеличение* обязательств.\\n" +
      "Главное правило: **Сумма дебетов всегда равна сумме кредитов** — это принцип двойной записи.\\n" +
      "Пример: компания покупает товар за 10 000 ₽. Дебет счёта «Товары» (актив увеличился) и Кредит счёта «Касса» (актив уменьшился) — оба на 10 000 ₽.",
  },
  // Step 2: Multiple choice (easy)
  {
    type: "task",
    task: {
      id: "mc_1",
      type: "multiple_choice",
      title: "Основы дебета и кредита",
      description: "Выберите правильное утверждение о дебете:",
      hint: "Вспомните: дебет — это левая сторона счёта",
      difficulty: 1,
      options: [
        {
          id: "opt1",
          label: "Дебет показывает увеличение активов",
          isCorrect: true,
          explanation: "Верно! Дебет активного счёта означает увеличение актива.",
        },
        {
          id: "opt2",
          label: "Дебет показывает увеличение обязательств",
          isCorrect: false,
          explanation:
            "Неверно. Увеличение обязательств отражается по кредиту.",
        },
        {
          id: "opt3",
          label: "Дебет — это правая сторона счёта",
          isCorrect: false,
          explanation: "Неверно. Дебет — это всегда левая сторона счёта.",
        },
        {
          id: "opt4",
          label: "Дебет и кредит — это одно и то же",
          isCorrect: false,
          explanation:
            "Неверно. Дебет и кредит — противоположные стороны счёта.",
        },
      ],
      multiSelect: false,
    },
  },
  // Step 3: Theory 2
  {
    type: "theory",
    theoryTitle: "Принцип двойной записи",
    theoryContent:
      "Каждая хозяйственная операция отражается **одновременно на двух счетах**: по дебету одного и по кредиту другого. Это и есть **двойная запись**.\\n" +
      "Формула: **Дебет счёта А = Кредит счёта Б**\\n" +
      "Рассмотрим примеры:\\n" +
      "• Получили деньги от клиента 50 000 ₽ → *Дебет «Касса»* / *Кредит «Выручка»*\\n" +
      "• Оплатили аренду 20 000 ₽ → *Дебет «Расходы на аренду»* / *Кредит «Расчётный счёт»*\\n" +
      "• Купили оборудование 100 000 ₽ → *Дебет «Основные средства»* / *Кредит «Расчётный счёт»*\\n" +
      "Запомните: **баланс всегда сходится**, потому что каждый рубль дебета уравновешен рублём кредита.",
  },
  // Step 4: Matching
  {
    type: "task",
    task: {
      id: "match_1",
      type: "matching",
      title: "Соедините операции с проводками",
      description:
        "Для каждой хозяйственной операции укажите правильную бухгалтерскую проводку.",
      hint: "Подумайте: какой актив увеличивается, какой уменьшается?",
      difficulty: 2,
      leftItems: [
        { id: "l1", label: "Покупка товара за наличные" },
        { id: "l2", label: "Получение оплаты от клиента" },
        { id: "l3", label: "Оплата аренды с расчётного счёта" },
        { id: "l4", label: "Получение кредита в банке" },
        { id: "l5", label: "Выплата зарплаты" },
      ],
      rightItems: [
        { id: "r1", label: "Дт Товары / Кт Касса" },
        { id: "r2", label: "Дт Касса / Кт Выручка" },
        { id: "r3", label: "Дт Расходы / Кт Расч. счёт" },
        { id: "r4", label: "Дт Расч. счёт / Кт Кредиты" },
        { id: "r5", label: "Дт Расходы на з/п / Кт Касса" },
      ],
      correctPairs: [
        { left: "l1", right: "r1" },
        { left: "l2", right: "r2" },
        { left: "l3", right: "r3" },
        { left: "l4", right: "r4" },
        { left: "l5", right: "r5" },
      ],
    },
  },
  // Step 5: Theory 3
  {
    type: "theory",
    theoryTitle: "Активные и пассивные счета",
    theoryContent:
      "Все бухгалтерские счета делятся на **активные** и **пассивные**.\\n" +
      "**Активные счета** учитывают имущество организации (то, чем владеем): касса, расчётный счёт, товары, оборудование, дебиторская задолженность.\\n" +
      "• Увеличение → по *дебету*\\n" +
      "• Уменьшение → по *кредиту*\\n" +
      "• Сальдо (остаток) — всегда *дебетовое*\\n\\n" +
      "**Пассивные счета** учитывают источники имущества (откуда взяли): уставный капитал, кредиты, кредиторская задолженность, нераспределённая прибыль.\\n" +
      "• Увеличение → по *кредиту*\\n" +
      "• Уменьшение → по *дебету*\\n" +
      "• Сальдо — всегда *кредитовое*",
  },
  // Step 6: Classification
  {
    type: "task",
    task: {
      id: "class_1",
      type: "classification",
      title: "Активный или пассивный?",
      description:
        "Распределите бухгалтерские счета по типам: активные и пассивные.",
      difficulty: 3,
      categories: [
        { id: "active", label: "Активные счета", color: "#6C5CE7" },
        { id: "passive", label: "Пассивные счета", color: "#00B894" },
      ],
      items: [
        { id: "i1", label: "Касса", correctCategory: "active" },
        { id: "i2", label: "Расчётный счёт", correctCategory: "active" },
        { id: "i3", label: "Уставный капитал", correctCategory: "passive" },
        { id: "i4", label: "Товары", correctCategory: "active" },
        { id: "i5", label: "Кредиты банка", correctCategory: "passive" },
        {
          id: "i6",
          label: "Кредиторская задолженность",
          correctCategory: "passive",
        },
        { id: "i7", label: "Основные средства", correctCategory: "active" },
        {
          id: "i8",
          label: "Нераспределённая прибыль",
          correctCategory: "passive",
        },
      ],
    },
  },
  // Step 7: Fill blanks
  {
    type: "task",
    task: {
      id: "fb_1",
      type: "fill_blanks",
      title: "Заполните пропуски в проводках",
      description:
        "Впишите недостающие элементы бухгалтерских проводок. Используйте сокращения: Дт (дебет) и Кт (кредит).",
      difficulty: 3,
      segments: [
        { type: "text", value: "Компания получила 100 000 ₽ от клиента на расчётный счёт: " },
        { type: "blank", id: "b1", correctAnswer: "Дт", width: 60 },
        { type: "text", value: " Расчётный счёт / " },
        { type: "blank", id: "b2", correctAnswer: "Кт", width: 60 },
        { type: "text", value: " Выручка на сумму " },
        { type: "blank", id: "b3", correctAnswer: "100000", width: 100 },
        { type: "text", value: " ₽.\n\nКомпания оплатила аренду 30 000 ₽ из кассы: Дт Расходы на аренду / Кт " },
        { type: "blank", id: "b4", correctAnswer: "Касса", width: 100 },
        { type: "text", value: " на сумму " },
        { type: "blank", id: "b5", correctAnswer: "30000", width: 100 },
        { type: "text", value: " ₽." },
      ],
    },
  },
  // Step 8: Fill table
  {
    type: "task",
    task: {
      id: "ft_1",
      type: "fill_table",
      title: "Заполните оборотную ведомость",
      description:
        "За месяц произошли операции. Заполните пустые ячейки оборотной ведомости. Начальное сальдо кассы: 50 000 ₽, расчётного счёта: 200 000 ₽.",
      hint: "Конечное сальдо = Начальное сальдо + Дебетовый оборот - Кредитовый оборот",
      difficulty: 4,
      table: {
        headers: [
          "Счёт",
          "Сальдо начальное (Дт)",
          "Оборот (Дт)",
          "Оборот (Кт)",
          "Сальдо конечное (Дт)",
        ],
        rows: [
          {
            cells: [
              { value: "Касса", editable: false },
              { value: "50 000", editable: false },
              { value: "80 000", editable: false },
              { value: "40 000", editable: false },
              {
                value: "",
                editable: true,
                correctAnswer: "90000",
                format: "number",
              },
            ],
          },
          {
            cells: [
              { value: "Расчётный счёт", editable: false },
              { value: "200 000", editable: false },
              {
                value: "",
                editable: true,
                correctAnswer: "150000",
                format: "number",
              },
              { value: "100 000", editable: false },
              {
                value: "",
                editable: true,
                correctAnswer: "250000",
                format: "number",
              },
            ],
          },
          {
            cells: [
              { value: "Товары", editable: false },
              { value: "30 000", editable: false },
              { value: "60 000", editable: false },
              {
                value: "",
                editable: true,
                correctAnswer: "20000",
                format: "number",
              },
              {
                value: "",
                editable: true,
                correctAnswer: "70000",
                format: "number",
              },
            ],
          },
          {
            cells: [
              { value: "ИТОГО", editable: false },
              {
                value: "",
                editable: true,
                correctAnswer: "280000",
                format: "number",
              },
              {
                value: "",
                editable: true,
                correctAnswer: "290000",
                format: "number",
              },
              {
                value: "",
                editable: true,
                correctAnswer: "160000",
                format: "number",
              },
              {
                value: "",
                editable: true,
                correctAnswer: "410000",
                format: "number",
              },
            ],
          },
        ],
      },
    },
  },
  // Step 9: Calculator steps
  {
    type: "task",
    task: {
      id: "calc_1",
      type: "calculator_steps",
      title: "Расчёт финансового результата",
      description:
        "Рассчитайте чистую прибыль компании за месяц, пошагово заполняя поля.",
      difficulty: 4,
      steps: [
        {
          id: "s1",
          instruction:
            "Выручка от продаж составила 500 000 ₽, себестоимость товаров — 300 000 ₽. Рассчитайте валовую прибыль.",
          formula: "500 000 − 300 000 = ?",
          inputs: [
            {
              id: "s1_1",
              label: "Валовая прибыль",
              correctAnswer: "200000",
              format: "number",
            },
          ],
        },
        {
          id: "s2",
          instruction:
            "Операционные расходы: аренда 40 000 ₽, зарплата 80 000 ₽, коммунальные 10 000 ₽. Рассчитайте общие операционные расходы и операционную прибыль.",
          formula: "200 000 − (40 000 + 80 000 + 10 000) = ?",
          inputs: [
            {
              id: "s2_1",
              label: "Операц. расходы",
              correctAnswer: "130000",
              format: "number",
            },
            {
              id: "s2_2",
              label: "Операц. прибыль",
              correctAnswer: "70000",
              format: "number",
            },
          ],
        },
        {
          id: "s3",
          instruction:
            "Налог на прибыль составляет 20%. Рассчитайте сумму налога и чистую прибыль.",
          formula: "70 000 × 20% = ? → 70 000 − налог = ?",
          inputs: [
            {
              id: "s3_1",
              label: "Сумма налога",
              correctAnswer: "14000",
              format: "number",
            },
            {
              id: "s3_2",
              label: "Чистая прибыль",
              correctAnswer: "56000",
              format: "number",
            },
          ],
        },
      ],
    },
  },
  // Step 10: Sorting (complex)
  {
    type: "task",
    task: {
      id: "sort_1",
      type: "sorting",
      title: "Порядок закрытия счетов в конце года",
      description:
        "Расположите этапы закрытия бухгалтерских счетов в конце отчётного года в правильном порядке.",
      difficulty: 5,
      items: [
        {
          id: "s1",
          label: "Провести инвентаризацию имущества и обязательств",
          correctPosition: 0,
        },
        {
          id: "s2",
          label: "Закрыть счета доходов (перенести на счёт прибылей и убытков)",
          correctPosition: 1,
        },
        {
          id: "s3",
          label: "Закрыть счета расходов (перенести на счёт прибылей и убытков)",
          correctPosition: 2,
        },
        {
          id: "s4",
          label: "Определить финансовый результат (прибыль или убыток)",
          correctPosition: 3,
        },
        {
          id: "s5",
          label: "Начислить налог на прибыль",
          correctPosition: 4,
        },
        {
          id: "s6",
          label: "Перенести чистую прибыль на счёт нераспределённой прибыли",
          correctPosition: 5,
        },
        {
          id: "s7",
          label: "Составить итоговый баланс",
          correctPosition: 6,
        },
      ],
    },
  },
];
