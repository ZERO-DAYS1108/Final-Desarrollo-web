import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";

function App() {
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState(null);
  const [view, setView] = useState("list");

  const STUDENT_ID = "20230001";

  useEffect(() => {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setItems(data);
    });

    return () => unsubscribe();
  }, []);

  const handleSave = async (formData) => {
    try {
      if (currentItem) {
        await updateDoc(doc(db, "items", currentItem.id), {
          ...formData,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "items"), {
          ...formData,
          studentId: STUDENT_ID,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setView("list");
      setCurrentItem(null);
    } catch (error) {
      alert("Error al guardar: " + error.message);
    }
  };

  const handleEdit = (item) => {
    setCurrentItem(item);
    setView("form");
  };

  const handleDelete = async (id) => {
    if (confirm("¿Seguro que quieres eliminar este elemento?")) {
      await deleteDoc(doc(db, "items", id));
    }
  };

  const goToForm = () => {
    setCurrentItem(null);
    setView("form");
  };

  const goToList = () => {
    setCurrentItem(null);
    setView("list");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Mis Items - Estudiante {STUDENT_ID}
        </h1>

        {view === "list" ? (
          <ItemList
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onNew={goToForm}
          />
        ) : (
          <ItemForm
            item={currentItem}
            onSave={handleSave}
            onCancel={goToList}
          />
        )}
      </div>
    </div>
  );
}

export default App;
