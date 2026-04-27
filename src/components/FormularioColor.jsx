import { useState, useEffect } from "react";
import ListaColores from "./ListaColores";

const coloresEspaniol = {
  rojo: "red",
  azul: "blue",
  verde: "green",
  amarillo: "yellow",
  negro: "black",
  blanco: "white",
  gris: "gray",
  rosa: "pink",
  violeta: "purple",
  naranja: "orange"
};

const FormularioColor = () => {
  const [color, setColor] = useState("");
  const [colores, setColores] = useState([]);

  useEffect(() => {
    const coloresGuardados =
      JSON.parse(localStorage.getItem("colores")) || [];
    setColores(coloresGuardados);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (color.trim() === "") return;

    const colorTraducido = color.toLowerCase();
    const colorFinal =
      coloresEspaniol[colorTraducido] || colorTraducido;

    const nuevosColores = [...colores, colorFinal];

    setColores(nuevosColores);

    localStorage.setItem(
      "colores",
      JSON.stringify(nuevosColores)
    );

    setColor("");
  };

  const borrarColor = (colorABorrar) => {
    const nuevaLista = colores.filter(
      (item) => item !== colorABorrar
    );

    setColores(nuevaLista);

    localStorage.setItem(
      "colores",
      JSON.stringify(nuevaLista)
    );
  };

  return (
    <>
      <div className="border border-gray-700 rounded-lg p-6 mb-6 bg-gray-900">
        <h4 className="text-xl mb-4">Paleta de colores</h4>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Ingrese un color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
             className="w-full px-3 py-2 mb-4 bg-gray-800 border border-blue-500 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
            Guardar
          </button>
        </form>
      </div>

      <ListaColores
        colores={colores}
        borrarColor={borrarColor}
      />
    </>
  );
};

export default FormularioColor;