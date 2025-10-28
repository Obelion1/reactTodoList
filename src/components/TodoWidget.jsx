import './TodoWidget.css';

function TodoWidget() {
  const todos = [
    { id: 1, text: "React Projekt vorbereiten" },
    { id: 2, text: "TodoWidget stylen" },
    { id: 3, text: "Abgabe prüfen" },
    { id: 4, text: "css fixen"}
  ];

  return (
    <div className="todo-widget">
      {todos.map(todo => (
        <div key={todo.id} className="todo-card">
          {todo.text}
        </div>
      ))}
    </div>
  );
}

export default TodoWidget;
