import { useShallow } from "zustand/shallow";
import "./App.css";
import { useTodo } from "../store/store";
import { useEffect } from "react";

function App() {
  const store = useTodo(
    useShallow((state) => ({
      todos: state.todos,
      oneTodo: state.oneTodo,
      getTodos: state.getTodos,
      getTodo: state.getTodo,
      postTodo: state.postTodo,
      updateTodo: state.updateTodo,
      isCompleted: state.isCompleted,
      deleteTodo: state.deleteTodo,
    })),
  );
  console.log(store);

  useEffect(() => {
    store.getTodos();
    store.getTodo(3);
  }, []);

  return <div>Zustand</div>;
}

export default App;
