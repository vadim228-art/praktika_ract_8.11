# React Практикум

Единый проект с решениями пяти практических заданий TOP Academy. Интерфейс и ответы на русском языке. Стек: React, Vite, JavaScript, обычный CSS и CSS Modules.

## Запуск

Нужен Node.js 22.12+ или 24 LTS и npm.

```sh
npm install
npm run dev
```

Откройте адрес из терминала (обычно http://127.0.0.1:5173). Альтернатива: `pnpm install && pnpm dev`. Для pnpm зафиксирован pnpm-lock.yaml.

```sh
npm run build
npm run preview
```

Сборка появляется в `dist/`. Для просмотра готовой сборки без установки зависимостей: `python3 -m http.server 8080 --directory dist`, затем http://localhost:8080. Открытие главного index.html через file:// не подходит для модульного приложения.

## Что выполнено

| Работа | Решение | Файлы |
| --- | --- | --- |
| 1. Зачем нужен React | Добавление и удаление задач без React; ручное обновление DOM и разбор проблем | public/vanilla/ |
| 2. Создание проекта | React + Vite, точные заголовки из условия, цитата и ответы | src/main.jsx, src/App.jsx, FirstProject в src/pages/Lessons.jsx |
| 3. JSX и стили | WelcomeCard со styles, Greeting, обычный CSS и CSS Module; письменные ответы | src/components/Greeting.jsx, src/components/Greeting.module.css, Styling |
| 4. Реактивность | Сравнение ручного и автоматического обновления имени, ответы на обсуждение | Reactivity |
| 5. События | onClick, onChange, onMouseOver; данные последнего события, макет и схема, теория | Events, public/event-map.svg |

`docs/assignments.md` — исходные условия со ссылками.
`docs/answers.md` — письменные ответы к каждому заданию.

Все пять заданий расположены на одной странице сверху вниз, без меню. Письменные ответы видны сразу под примерами. Состояние примеров живёт в памяти и сбрасывается при перезагрузке.

Первый пример загружается в iframe из public/vanilla/index.html. Он самостоятельный и не содержит React. Для независимого запуска: `python3 -m http.server 8080 --directory public/vanilla`.

Ручной режим работы 4 — интерактивная модель бумажного упражнения. Поиск и предпросмотр в работе 5 иллюстрируют события и не обращаются к видеосервису.

Примеры и оформление работают без внешних сервисов. Используется системный шрифт.
# react-practice
