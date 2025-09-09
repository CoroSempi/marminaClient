import React, { useEffect, useState } from "react";
import "./prizeList.css";

export default function PrizeList() {
  const [prizes, setPrizes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", quantity: "" });

  const fetchPrizes = async () => {
    try {
      const res = await fetch("https://marmina-server.vercel.app/api/admin/prize");
      const data = await res.json();
      setPrizes(data);
    } catch (err) {
      console.error("Error fetching prizes:", err);
    }
  };

  useEffect(() => {
    fetchPrizes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذه الجائزة؟")) return;
    try {
      await fetch(`https://marmina-server.vercel.app/api/admin/prize/${id}`, {
        method: "DELETE",
      });
      setPrizes(prizes.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting prize:", err);
    }
  };

  const handleEdit = (prize) => {
    setEditingId(prize._id);
    setEditData({ title: prize.title, quantity: prize.quantity });
  };

  const handleSave = async (id) => {
    try {
      const res = await fetch(
        `https://marmina-server.vercel.app/api/admin/prize/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editData),
        }
      );
      const data = await res.json();

      setPrizes(
        prizes.map((p) => (p._id === id ? { ...p, ...data.prize } : p))
      );
      setEditingId(null);
    } catch (err) {
      console.error("Error updating prize:", err);
    }
  };

  return (
    <div className="prize-list">
      <h2>🏆 قائمة الجوائز</h2>
      <table>
        <thead>
          <tr>
            <th>الصورة</th>
            <th>العنوان</th>
            <th>الكمية</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {prizes.map((prize) => (
            <tr key={prize._id}>
              <td>
                <img
                  src={`${prize.pic}`}
                  alt={prize.title}
                  className="prize-img"
                />
              </td>

              <td>
                {editingId === prize._id ? (
                  <input
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />
                ) : (
                  prize.title
                )}
              </td>

              <td>
                {editingId === prize._id ? (
                  <input
                    type="number"
                    value={editData.quantity}
                    onChange={(e) =>
                      setEditData({ ...editData, quantity: e.target.value })
                    }
                  />
                ) : (
                  prize.quantity
                )}
              </td>

              <td>
                {editingId === prize._id ? (
                  <>
                    <button onClick={() => handleSave(prize._id)}>
                      💾 حفظ
                    </button>
                    <button onClick={() => setEditingId(null)}>❌ إلغاء</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(prize)}>✏️ تعديل</button>
                    <button onClick={() => handleDelete(prize._id)}>
                      🗑️ حذف
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
