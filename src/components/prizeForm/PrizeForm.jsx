import React, { useState } from "react";
import "./PrizeForm.css";

export default function PrizeForm() {
  const [title, setTitle] = useState("");
  const [quantity, setQuantity] = useState("");
  const [pic, setPic] = useState(""); // هيبقى رابط بدل Base64
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !quantity || !pic) {
      alert("الرجاء إدخال كل البيانات");
      return;
    }

    try {
      setIsLoading(true);
      const res = await fetch(
        "https://marmina-server.vercel.app/api/admin/prize",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, quantity, pic }), // هيبعت الرابط
        }
      );

      const data = await res.json();
      setIsLoading(false);
      if (res.ok) {
        alert("تمت إضافة الجائزة بنجاح ✅");
        setTitle("");
        setQuantity("");
        setPic("");
      } else {
        alert(data.message || "حدث خطأ");
      }
    } catch (err) {
      setIsLoading(false);
      console.error("Error adding prize:", err);
    }
  };

  return (
    <form className="prize-form" onSubmit={handleSubmit}>
      <h2>إضافة جائزة جديدة</h2>

      <input
        type="text"
        placeholder="عنوان الجائزة"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="الكمية"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <input
        type="text"
        placeholder="رابط صورة الجائزة"
        value={pic}
        onChange={(e) => setPic(e.target.value)}
      />

      {pic && (
        <div className="preview">
          <img src={pic} alt="preview" />
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        style={{ opacity: isLoading ? 0.6 : 1 }}
      >
        {isLoading ? "تحميل..." : "إضافة"}
      </button>
    </form>
  );
}
