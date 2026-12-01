import { Motivation, FirstProject, Styling, Reactivity, Events } from './pages/Lessons.jsx';

export default function App() {
  return (
    <main>
      <h1>Практические задания по React</h1>
      <section>
        <h2>Задание 1. Зачем нужен React</h2>
        <Motivation />
      </section>
      <section>
        <h2>Задание 2. Создание проекта React + Vite</h2>
        <FirstProject />
      </section>
      <section>
        <h2>Задание 3. JSX и стилизация компонентов</h2>
        <Styling />
      </section>
      <section>
        <h2>Задание 4. Реактивность</h2>
        <Reactivity />
      </section>
      <section>
        <h2>Задание 5. Обработка событий</h2>
        <Events />
      </section>
    </main>
  );
}
