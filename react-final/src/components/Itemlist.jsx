export default function ItemList({ items, onEdit, onDelete, onNew }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Lista de Items</h2>
        <button
          onClick={onNew}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          + Nuevo Item
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No hay items aún. ¡Crea el primero!
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  {item.description && (
                    <p className="text-gray-600 mt-1">{item.description}</p>
                  )}
                  <small className="text-gray-400">
                    Creado: {item.createdAt?.toDate().toLocaleString() || "—"}
                  </small>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => onEdit(item)}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
