import { ServiceForm } from "./components/ServiceForm";
import { ServiceList } from "./components/ServiceList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Управление услугами</h1>
      <ServiceForm />
      <ServiceList />
    </div>
  );
}

export default App;
