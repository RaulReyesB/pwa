import { useState } from "react";
import editIcon from "../assets/boton-editar.png";
import deleteIcon from "../assets/borrar.png";

function TablaLibros({ libros, alEliminar, alActualizar }) {
  const [isbnEditando, setIsbnEditando] = useState(null);
  const [datosEditar, setDatosEditar] = useState({});

  const iniciarEdicion = (libro) => {
    setIsbnEditando(libro.isbn);
    setDatosEditar(libro);
  };

  const handleChange = (e) => {
    setDatosEditar({ ...datosEditar, [e.target.name]: e.target.value });
  };

  const guardarEdicion = () => {
    alActualizar(datosEditar);
    setIsbnEditando(null);
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Codigo Lirbo</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Editorial</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {libros.map((l) => (
          <tr
            key={l.isbn}
            className={isbnEditando === l.isbn ? "editing-row" : ""}
          >
            {isbnEditando === l.isbn ? (
              <>
                <td>{l.isbn}</td>
                <td>
                  <input
                    className="table-input"
                    name="titulo"
                    value={datosEditar.titulo || ""}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    className="table-input"
                    name="autor"
                    value={datosEditar.autor || ""}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    className="table-input"
                    name="editorial"
                    value={datosEditar.editorial || ""}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    className="table-input"
                    name="precio"
                    value={datosEditar.precio || ""}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <input
                    className="table-input"
                    name="stock"
                    value={datosEditar.stock || ""}
                    onChange={handleChange}
                  />
                </td>
                <td>
                  <button onClick={guardarEdicion}>Guardar</button>
                </td>
              </>
            ) : (
              <>
                <td>{l.isbn}</td>
                <td>{l.titulo}</td>
                <td>{l.autor}</td>
                <td>{l.editorial}</td>
                <td>${l.precio}</td>
                <td>{l.stock}</td>
                <td>
                  <img
                    src={editIcon}
                    alt="Editar"
                    onClick={() => iniciarEdicion(l)}
                    className="icon-btn"
                  />
                  <img
                    src={deleteIcon}
                    alt="Eliminar"
                    onClick={() => alEliminar(l.isbn)}
                    className="icon-btn"
                  />
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TablaLibros;
