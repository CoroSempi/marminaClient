import React from "react";
import "./footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" dir="rtl" aria-label="تذييل الموقع">
      <div className="footer-container">
 
        <section className="footer-col">
          <h3 className="footer-title">عنّا</h3>
          <p className="footer-text">
           اسره مارمينا للشباب الجامعيين والخريجين بطهطا وجهينة وتوابعها.
          </p>
        </section>


        <section className="footer-col">
          <h3 className="footer-title">تواصل معنا</h3>
          <ul className="footer-contact">
            <li>📍 سوهاج, طهطا</li>
            <li style={{direction: "ltr"}}>📞 20 15 03356705</li>
          </ul>
        </section>

        <section className="footer-col">
          <h3 className="footer-title">تابعنا</h3>
          <div className="footer-social">
            <a href="https://www.facebook.com/share/1CMpuTK6dN/" aria-label="Facebook">فيسبوك</a>
            <a href="https://www.instagram.com/mar_mina_family?igsh=NWQxOTF6N3lkaTZw" aria-label="Instagram">إنستجرام</a>
          </div>
        </section>
      </div>

      <div className="footer-bottom">
        <small>© {year} جميع الحقوق محفوظة</small>
      </div>
    </footer>
  );
}
