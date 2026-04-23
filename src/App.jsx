import "./App.css";
import Formulario from "./Componentes/Formulario";
import TodoList from "./Componentes/TodoList";

function App() {
  return (
    <div className="container">
      
      <div className="card">
        <Formulario />
      </div>

      <div className="card">
        <TodoList />
      </div>

    </div>
  );
}
export default App;