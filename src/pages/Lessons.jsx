import { useState } from 'react';
import { Code, Answers } from '../components/UI.jsx';
import Greeting from '../components/Greeting.jsx';

// Задание 1. Сам список написан без React и загружается отдельной страницей.
export function Motivation() {
  return (
    <>
      <p>Список задач на чистом JavaScript: добавление и удаление без перезагрузки страницы.</p>
      <iframe src="/vanilla/index.html" title="Список задач на чистом JavaScript" />
      <p><a href="/vanilla/index.html" target="_blank" rel="noreferrer">Открыть пример отдельно</a></p>
      <h3>Как реализовано</h3>
      <p>Задачи хранятся в массиве объектов с id и текстом. Обработчик submit отменяет перезагрузку, добавляет задачу в массив и создаёт li через createElement. Один обработчик click на списке находит кнопку удаления и удаляет задачу из массива и DOM. Отдельно обновляются счётчик и сообщение пустого списка.</p>
      <h3>Проблемы ручного подхода</h3>
      <p><strong>Повторяющийся код:</strong> создание элементов и назначение обработчиков приходится описывать вручную.</p>
      <p><strong>Обновление DOM:</strong> нужно самостоятельно синхронизировать массив, список и счётчик.</p>
      <p><strong>Сбои состояния:</strong> можно удалить элемент с экрана и забыть убрать его из массива.</p>
      <p><strong>Масштабирование:</strong> фильтрация и редактирование добавляют новые зависимые обновления.</p>
      <p><strong>Смешение логики и представления:</strong> обработчики данных содержат команды создания и изменения разметки.</p>
      <p>В React мы описываем, как интерфейс зависит от состояния. При изменении состояния React согласует DOM с результатом рендера компонента.</p>
    </>
  );
}

// Задание 2. Первая JSX-страница и ответы о структуре проекта.
export function FirstProject() {
  return (
    <>
      <h3>Мой первый проект на React</h3>
      <p>Собран с помощью Vite</p>
      <p>«Большое путешествие начинается с маленького шага.» 💻</p>
      <h3>Создание нового проекта</h3>
      <Code>{`npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev`}</Code>
      <h3>Запуск этого готового проекта</h3>
      <Code>{`npm install
npm run dev`}</Code>
      <Answers items={[
        ['Что происходит при изменении JSX?', 'Vite отправляет обновление модуля браузеру через HMR. React Fast Refresh обычно сохраняет состояние совместимых компонентов; некоторые изменения требуют повторного монтирования или перезагрузки.'],
        ['Чем HTML в Vite отличается от обычной HTML-страницы?', 'index.html остаётся обычным HTML, но служит точкой входа сборщика. Он содержит root и подключает src/main.jsx. Vite преобразует JSX и обрабатывает импорты: сам браузер JSX не исполняет.'],
        ['Где начинается React в проекте?', 'В src/main.jsx: createRoot получает контейнер root, а render отображает App. В src/App.jsx последовательно подключаются компоненты пяти работ.'],
      ]} />
    </>
  );
}

// Задание 3. Встроенный объект стилей и дополнительный компонент Greeting.
export function WelcomeCard() {
  const user = 'Мария';
  const styles = {
    color: 'purple',
    padding: '10px',
    border: '1px solid gray',
    borderRadius: '10px',
  };
  return (
    <div style={styles}>
      <h4>Добро пожаловать, {user}!</h4>
      <p>Сегодня прекрасный день для изучения React 💻</p>
    </div>
  );
}

export function Styling() {
  return (
    <>
      <h3>Компонент WelcomeCard</h3>
      <WelcomeCard />
      <Answers items={[
        ['Что делает переменная styles?', 'Хранит объект с CSS-свойствами, который передаётся элементу через style={styles}. Названия свойств записываются в camelCase: borderRadius вместо border-radius.'],
        ['В чём отличие style={{ … }} от CSS-классов?', 'style получает JavaScript-объект: внешние скобки вставляют выражение в JSX, внутренние создают объект. className задаёт CSS-класс, правила которого находятся в таблице стилей.'],
        ['Какие плюсы и минусы встроенных стилей?', 'Плюсы: можно вычислять значения из props и состояния, стили находятся рядом с компонентом. Минусы: их сложнее переиспользовать; объект style не описывает :hover, @media и вложенные селекторы. Для этого удобнее CSS.'],
        ['Какие правила JSX нужно соблюдать?', 'Использовать className вместо class и htmlFor вместо for; закрывать все теги; возвращать один корневой элемент или фрагмент; писать события в camelCase; вставлять JavaScript-выражения в фигурных скобках. Строковые атрибуты заключаются в кавычки. Имена компонентов начинаются с заглавной буквы.'],
      ]} />
      <h3>Дополнительное задание: Greeting</h3>
      <Greeting name="Алексей" message="Сегодня изучаем стилизацию компонентов." />
      <p>Greeting получает имя и сообщение через props. Он оформлен CSS Module, WelcomeCard — встроенными стилями, страница — обычным CSS.</p>
    </>
  );
}

// Задание 4. Интерактивная модель бумажного группового упражнения.
export function Reactivity() {
  const [manualInput, setManualInput] = useState('Мария');
  const [manualName, setManualName] = useState('Мария');
  const [name, setName] = useState('Мария');
  return (
    <>
      <p>Бумажный эксперимент: «пользователь» вводит имя, «разработчик» даёт команды стереть старое имя и написать новое, «браузер» выполняет их ручкой. Повторяем для имён Мария, Антон, Ирина, Олег.</p>
      <h3>Ручной режим — модель команд</h3>
      <label htmlFor="manual-name">Введите имя</label>
      <input id="manual-name" value={manualInput} maxLength={60} onChange={event => setManualInput(event.target.value)} />
      <p className="greeting-output">Привет, {manualName.trim() || 'Друг'}!</p>
      <button onClick={() => setManualName(manualInput)}>Обновить надпись вручную</button>
      <h3>Реактивный режим</h3>
      <label htmlFor="reactive-name">Введите имя</label>
      <input id="reactive-name" value={name} maxLength={60} onChange={event => setName(event.target.value)} />
      <p className="greeting-output" aria-live="polite">Привет, {name.trim() || 'Друг'}!</p>
      <Code>{`const [name, setName] = useState('Мария');
<input value={name} onChange={event => setName(event.target.value)} />
<p>Привет, {name}!</p>`}</Code>
      <p>Оба блока сделаны на React. Первый специально моделирует ручную команду обновления, второй сразу отображает новое состояние.</p>
      <Answers items={[
        ['Что происходило с каждым новым вводом?', 'В бумажном варианте приходилось стирать старое имя и писать новое по отдельной команде. В модели ручного режима надпись меняется после нажатия кнопки. В реактивном режиме ввод сразу меняет состояние и приветствие.'],
        ['Насколько это утомительно и кто устал бы быстрее?', 'Повторять одни и те же команды утомительно. Ожидаемо быстрее устают разработчик, дающий команды, и браузер, выполняющий исправления; пользователь только вводит имена. Это вывод модели, а не результат проведённого группового измерения.'],
        ['Как бы это выглядело в реактивной системе и чем помог бы React?', 'Один раз описываем зависимость приветствия от name. Обработчик вызывает setName; React повторно рендерит компонент и обновляет необходимые части DOM. Отдельные команды стереть и написать не требуются.'],
      ]} />
    </>
  );
}

// Задание 5. Обработчики и простой макет элементов видеосервиса.
export function Events() {
  const [liked, setLiked] = useState(false);
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState(false);
  const [following, setFollowing] = useState(false);
  const [lastEvent, setLastEvent] = useState(null);

  function record(event) {
    // Считываем currentTarget во время вызова обработчика.
    setLastEvent({ type: event.type, target: event.target.tagName, currentTarget: event.currentTarget.tagName });
  }

  return (
    <>
      <Answers items={[
        ['Что делает onClick?', 'Обрабатывает активацию элемента, например нажатие кнопки мышью или клавиатурой.'],
        ['Что делает onChange?', 'В текстовых полях React обрабатывает изменения ввода. Обычно обновляет состояние управляемого поля.'],
        ['Что делает onMouseOver?', 'Срабатывает при наведении курсора, в том числе при переходе на вложенные элементы. Для входа в область без таких повторов часто используют onMouseEnter.'],
        ['Чем события React отличаются от обычного JS?', 'В обычном JS обработчик обычно связывают с DOM-элементом через addEventListener. В React функцию передают JSX-пропу, например onClick={handleClick}; React управляет связыванием и передаёт объект события с унифицированным интерфейсом.'],
        ['Что такое event? Какие свойства у него есть?', 'event — объект с информацией о событии. type содержит тип, target — исходный элемент события, currentTarget — элемент, чей обработчик выполняется. Значения currentTarget нужно считывать внутри обработчика. Для отмены стандартного действия используют event.preventDefault().'],
        ['Почему события пишутся в camelCase?', 'Это соглашение JSX API React: onClick, onChange, onMouseOver — имена JavaScript-пропов. Регистр имеет значение: onclick не заменяет onClick.'],
        ['Что произойдёт с onClick={alert("Привет!")}?', 'alert выполнится немедленно при рендере. Его результат undefined попадёт в onClick, поэтому обработчик клика не установится. Нужно передать функцию: onClick={() => alert("Привет!")} или onClick={handleClick}. Стрелочная функция прямо в JSX допустима.'],
      ]} />
      <Code>{`// Правильно: вызывается при клике
<button onClick={() => alert('Привет!')}>Нажми</button>

// Ошибка: вызывается при рендере
// <button onClick={alert('Привет!')}>Нажми</button>`}</Code>
      <h3>Пример: элементы видеосервиса</h3>
      <label htmlFor="video-search">Поиск — onChange</label>
      <input id="video-search" value={query} maxLength={100} onChange={event => { setQuery(event.target.value); record(event); }} />
      <p>Поисковый запрос: {query || 'не введён'}</p>
      <button
        className={`preview ${preview ? 'active' : ''}`}
        onMouseOver={event => { setPreview(true); record(event); }}
        onMouseLeave={() => setPreview(false)}
        onFocus={() => setPreview(true)}
        onBlur={() => setPreview(false)}
      >
        {preview ? 'Предпросмотр включён' : 'Обложка видео: наведите курсор — onMouseOver'}
      </button>
      <div className="button-row">
        <button aria-pressed={liked} onClick={event => { setLiked(value => !value); record(event); }}>
          {liked ? 'Нравится: 1' : 'Нравится: 0'}
        </button>
        <button aria-pressed={following} onClick={event => { setFollowing(value => !value); record(event); }}>
          {following ? 'Вы подписаны' : 'Подписаться'}
        </button>
      </div>
      <p>Последнее событие: {lastEvent ? `${lastEvent.type}; target: ${lastEvent.target}; currentTarget: ${lastEvent.currentTarget}` : 'пока нет'}</p>
      <p>Учебный макет: действия меняют локальное состояние. Реальный поиск и видео не подключены.</p>
      <h3>Схема: элемент → событие → результат</h3>
      <div className="table-container"><table>
        <thead><tr><th>Элемент</th><th>Событие</th><th>Результат</th></tr></thead>
        <tbody>
          <tr><td>Кнопка «Нравится»</td><td>onClick</td><td>Меняется лайк и счётчик</td></tr>
          <tr><td>Поле поиска</td><td>onChange</td><td>Меняется поисковый запрос</td></tr>
          <tr><td>Обложка видео</td><td>onMouseOver</td><td>Включается предпросмотр</td></tr>
          <tr><td>Кнопка подписки</td><td>onClick</td><td>Меняется статус подписки</td></tr>
        </tbody>
      </table></div>
      <p><a href="/event-map.svg" target="_blank" rel="noreferrer">Открыть схему с подписями</a></p>
    </>
  );
}
