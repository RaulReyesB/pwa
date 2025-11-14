import { useState } from "react";

function FormularioLibro({ alAgregar }) {
  const [formData, setFormData] = useState({
    isbn: "",
    titulo: "",
    autor: "",
    editorial: "",
    precio: "",
    stock: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.isbn || !formData.titulo) {
      alert("Por favor, completa los campos obligatorios (ISBN y Título).");
      return;
    }

    alAgregar(formData);
    setFormData({
      isbn: "",
      titulo: "",
      autor: "",
      editorial: "",
      precio: "",
      stock: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="isbn"
        placeholder="Codigo Libro"
        value={formData.isbn}
        onChange={handleChange}
        required
      />
      <input
        name="titulo"
        placeholder="Título del libro"
        value={formData.titulo}
        onChange={handleChange}
        required
      />
      <input
        name="autor"
        placeholder="Autor"
        value={formData.autor}
        onChange={handleChange}
      />
      <input
        name="editorial"
        placeholder="Editorial"
        value={formData.editorial}
        onChange={handleChange}
      />
      <input
        name="precio"
        type="number"
        placeholder="Precio"
        value={formData.precio}
        onChange={handleChange}
      />
      <input
        name="stock"
        type="number"
        placeholder="Stock disponible"
        value={formData.stock}
        onChange={handleChange}
      />
      <button type="submit">Agregar Libro</button>
    </form>
  );
}

export default FormularioLibro;
