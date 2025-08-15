import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
    toast.success("Contador incrementado");
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
      toast.info("Contador decrementado");
    } else {
      toast.error("No puede ser menor que 0");
    }
  };

  const reset = () => {
    setCount(0);
    toast.warning("Contador reiniciado");
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Contador de Observaciones</h1>
      <div className="card p-4 text-center shadow">
        <h2 className="display-4">{count}</h2>
        <div className="mt-3">
          <button className="btn btn-success m-2" onClick={increment}>
            Incrementar
          </button>
          <button className="btn btn-danger m-2" onClick={decrement}>
            Decrementar
          </button>
          <button className="btn btn-secondary m-2" onClick={reset}>
            Reiniciar
          </button>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={1500} />
    </div>
  );
}
