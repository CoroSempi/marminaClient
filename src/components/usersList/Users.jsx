import React, { useEffect, useState } from "react";
import "./UserList.css";

export default function Users() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch(
        "https://marmina-server.vercel.app/api/admin/users"
      );
      const data = await res.json();
      if (res.ok) setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("هل تريد حذف هذا المستخدم؟")) return;
    try {
      const res = await fetch(
        `https://marmina-server.vercel.app/api/admin/users/${id}`,
        {
          method: "DELETE",
        }
      );
      if (res.ok) {
        setUsers(users.filter((u) => u._id !== id));
        alert("تم حذف المستخدم ✅");
      } else {
        alert("فشل الحذف");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };
  const exportToExcel = () => {
    if (users.length === 0) {
      alert("لا يوجد بيانات للتصدير");
      return;
    }

    const headers = Object.keys(users[0]);
    const rows = users.map((user) =>
      headers.map((h) => `"${user[h] || ""}"`).join(",")
    );

    const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "users_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="user-list">
      <h2>قائمة الطلاب</h2>
      <button className="export-btn" onClick={exportToExcel}>
        ⬇️ تصدير Excel
      </button>

      <table>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>الهاتف</th>
            <th>النوع</th>
            <th>المركز / المنطقة</th>
            <th>السنة الدراسية</th>
            <th>الكلية</th>
            <th>الجامعة</th>
            <th>أب الاعتراف</th>
            <th>سكن طلابي</th>
            <th>ملاحظات</th>
            <th>عمليات</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.fullName}</td>
                <td>{user.phoneNumber}</td>
                <td>{user.gender}</td>
                <td>{user.location}</td>
                <td>{user.academicYear}</td>
                <td>{user.college}</td>
                <td>{user.university}</td>
                <td>{user.confessionFather}</td>
                <td>{user.housing ? "نعم" : "لا"}</td>
                <td>{user.notes}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteUser(user._id)}
                  >
                    🗑️ حذف
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="11">لا يوجد طلاب مسجلين</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
