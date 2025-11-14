import { useState, useEffect } from "react";
import FormularioLibro from "./components/ProductForm";
import TablaLibros from "./components/ProductTable";
import { getDB } from "./d"; 
import "./index.css";

function App() {
  const [libros, setLibros] = useState([]);

  useEffect(() => {
    (async () => {
      const db = await getDB();
      const todos = await db.getAll("libros");
      setLibros(todos);
    })();
  }, []);

  const guardarCambios = async (nuevosLibros) => {
    const db = await getDB();
    setLibros(nuevosLibros);
    for (const l of nuevosLibros) {
      await db.put("libros", l);
    }
  };

  const agregarLibro = (libro) => {
    const nuevos = [...libros, libro];
    guardarCambios(nuevos);
  };

  const eliminarLibro = async (isbn) => {
    const nuevos = libros.filter((l) => l.isbn !== isbn);
    guardarCambios(nuevos);

    const db = await getDB();
    await db.delete("libros", isbn);
  };

  const actualizarLibro = (libroActualizado) => {
    const nuevos = libros.map((l) =>
      l.isbn === libroActualizado.isbn ? libroActualizado : l
    );
    guardarCambios(nuevos);
  };

  return (
    <div className="container">
      <h2>Agregar Nuevo Libro</h2>
      <FormularioLibro alAgregar={agregarLibro} />

      <h3>Lista de Libros ({libros.length})</h3>
      <TablaLibros
        libros={libros}
        alEliminar={eliminarLibro}
        alActualizar={actualizarLibro}
      />
    </div>
  );
}

export default App;