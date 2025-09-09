import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./userForm.css";
import { useNavigate } from "react-router-dom";

export default function UserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm({ mode: "onChange" });

  const nav = useNavigate();
  const selectedLocation = watch("location");

  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [savedUserName, setSavedUserName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const userName = localStorage.getItem("userName");
    if (userId && userName) {
      setAlreadyRegistered(true);
      setSavedUserName(userName);
    }
  }, []);

  const onSubmit = async (data) => {
    try {
      if (data.location === "other" && data.customLocation) {
        data.location = data.customLocation;
      }
      delete data.customLocation;

      console.log("Form Data:", data);

      setLoading(true);
      const res = await fetch(
        "https://marmina-server.vercel.app/api/user/form",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();
      setLoading(false);
      console.log(result);
      if (res.ok) {
        localStorage.setItem("userId", result.user._id);
        localStorage.setItem("userName", result.user.fullName);
        nav("/spiningWheel");
      } else {
        alert("حدث خطأ أثناء إرسال البيانات. حاول مرة أخرى.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  if (alreadyRegistered) {
    return (
      <div className="form-wrapper">
        <h1 className="form-title">مرحباً يا {savedUserName} 👋</h1>
        <p className="form-subtitle">لقد قمت بتسجيل بياناتك مسبقاً</p>
        <button onClick={() => nav("/spiningWheel")}>
          اذهب إلى عجلة الجوائز 🎁
        </button>
      </div>
    );
  }

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <h1 className="form-title">تسجيل بيانات الطالب</h1>
        <p className="form-subtitle">من فضلك املأ البيانات التالية بدقة</p>
      </div>

      <form className="user-form" onSubmit={handleSubmit(onSubmit)}>
        {/* الاسم */}
        <input
          placeholder="الاسم بالكامل"
          {...register("fullName", { required: "الاسم مطلوب" })}
          className={errors.fullName ? "error" : ""}
        />
        {errors.fullName && (
          <p className="error-text">{errors.fullName.message}</p>
        )}

        {/* الهاتف */}
        <input
          placeholder="رقم الهاتف"
          type="number"
          {...register("phoneNumber", {
            required: "رقم الهاتف مطلوب",
            minLength: { value: 8, message: "الرقم قصير جدًا" },
          })}
          className={errors.phoneNumber ? "error" : ""}
        />
        {errors.phoneNumber && (
          <p className="error-text">{errors.phoneNumber.message}</p>
        )}

        {/* النوع */}
        <select
          {...register("gender", { required: "النوع مطلوب" })}
          className={errors.gender ? "error" : ""}
        >
          <option value="">اختر النوع</option>
          <option value="ذكر">ذكر</option>
          <option value="أنثى">أنثى</option>
        </select>
        {errors.gender && <p className="error-text">{errors.gender.message}</p>}

        {/* مركز / منطقة */}
        <select
          {...register("location", { required: "المركز / المنطقة مطلوب" })}
          className={errors.location ? "error" : ""}
        >
          <option value="">اختر المركز / المنطقة</option>
          <option value="طهطا">طهطا</option>
          <option value="جهينة">جهينة</option>
          <option value="other">أخرى</option>
        </select>
        {errors.location && (
          <p className="error-text">{errors.location.message}</p>
        )}

        {/* يظهر فقط لو اختار "أخرى" */}
        {selectedLocation === "other" && (
          <>
            <input
              placeholder="اكتب مركز / منطقة أخرى"
              {...register("customLocation", {
                required: "من فضلك اكتب المركز / المنطقة",
              })}
              className={errors.customLocation ? "error" : ""}
            />
            {errors.customLocation && (
              <p className="error-text">{errors.customLocation.message}</p>
            )}
          </>
        )}

        {/* السنة الدراسية */}
        <input
          placeholder="السنة الدراسية"
          {...register("academicYear", { required: "السنة الدراسية مطلوبة" })}
          className={errors.academicYear ? "error" : ""}
        />
        {errors.academicYear && (
          <p className="error-text">{errors.academicYear.message}</p>
        )}

        {/* الكلية */}
        <input
          placeholder="الكلية"
          {...register("college", { required: "الكلية مطلوبة" })}
          className={errors.college ? "error" : ""}
        />
        {errors.college && (
          <p className="error-text">{errors.college.message}</p>
        )}

        {/* الجامعة */}
        <input
          placeholder="الجامعة"
          {...register("university", { required: "الجامعة مطلوبة" })}
          className={errors.university ? "error" : ""}
        />
        {errors.university && (
          <p className="error-text">{errors.university.message}</p>
        )}

        {/* أب الاعتراف */}
        <input
          placeholder="أب الاعتراف"
          {...register("confessionFather", { required: "أب الاعتراف مطلوب" })}
          className={errors.confessionFather ? "error" : ""}
        />
        {errors.confessionFather && (
          <p className="error-text">{errors.confessionFather.message}</p>
        )}

        {/* سكن طلابي */}
        <select
          {...register("housing", { required: "الإجابة مطلوبة" })}
          className={errors.housing ? "error" : ""}
        >
          <option value="">هل تسكن في سكن طلابي؟</option>
          <option value="true">نعم</option>
          <option value="false">لا</option>
        </select>
        {errors.housing && (
          <p className="error-text">{errors.housing.message}</p>
        )}

        {/* ملاحظات */}
        <textarea placeholder=" ملاحظات, إقتراحات (اختياري)"  rows="3" {...register("notes")} />

        {/* زر الإرسال */}
        <button type="submit" disabled={!isValid || loading}>
          {loading ? "تحميل" : "إرسال"} 
        </button>
      </form>
    </div>
  );
}
