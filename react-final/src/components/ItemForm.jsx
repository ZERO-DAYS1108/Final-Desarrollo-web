import { useState, useEffect } from "react";

export default function ItemForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState({ title: "", description: "" });

  useEffect(() => {
    const next = {
      title: item?.title ?? "",
      description: item?.description ?? "",
    };
    setForm((prev) => {
      if (prev.title === next.title && prev.description === next.description)
        return prev;
      return next;
    });
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    const description = form.description.trim();
    if (!title) {
      alert("El título es obligatorio");
      return;
    }
    onSave({ title, description: description || null });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        {item ? "Editar Item" : "Nuevo Item"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Título <span className="text-red-500">*</span>
          </label>
          <input
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Tarea de matemáticas"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción (opcional)
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Detalles adicionales..."
          />
        </div>

        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 border border-gray-300 rounded hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            {item ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>
    </div>
  );
}
