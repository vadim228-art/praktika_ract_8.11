export function Code({ children }) {
  return <pre><code>{children}</code></pre>;
}

export function Answers({ items }) {
  return <div>{items.map(([question, answer]) => (
    <div key={question}>
      <h4>{question}</h4>
      <p>{answer}</p>
    </div>
  ))}</div>;
}
