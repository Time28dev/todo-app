import Counter from "./components/counter";
import TodoList from "./components/TodoList";
import UserData from "./components/UserData";


function App() {
  return (
    <div>
      <h1>Todo App</h1>

      <Counter />
      <TodoList />
      <UserData />
    </div>
  );
}

export default App;
