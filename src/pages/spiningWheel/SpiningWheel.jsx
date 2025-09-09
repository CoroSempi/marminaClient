import React, { useState, useEffect } from "react";
import "./SpinWheel.css";

export default function SpiningWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [prize, setPrize] = useState(null);
  const [showDialog, setShowDialog] = useState(false);

  const userName = localStorage.getItem("userName");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const savedPrize = localStorage.getItem("prize");
    if (savedPrize) {
      setPrize(JSON.parse(savedPrize));
      setShowDialog(true); 
    }
  }, []);

  const spinWheel = async () => {
    if (isSpinning) return;

    const savedPrize = localStorage.getItem("prize");
    if (savedPrize) {
      setPrize(JSON.parse(savedPrize));
      setShowDialog(true);
      return;
    }

    setIsSpinning(true);

    try {
      const res = await fetch(
        `https://marmina-server.vercel.app/api/user/spinTheWheel/${userId}`
      );
      const result = await res.json();

      if (res.ok && result.prize) {
        localStorage.setItem("prize", JSON.stringify(result.prize));
      }

      setTimeout(() => {
        setPrize(result.prize);
        setShowDialog(true);
        setIsSpinning(false);
      }, 5000);
    } catch (error) {
      console.error("Error spinning:", error);
      setIsSpinning(false);
    }
  };

  return (
    <div className="wheel-page">
      <h1 className="welcome">أهلاً يا {userName} 👋</h1>

      {!prize ? (
        <>
          <p className="subtitle">جرب حظك مع عجلة الجوائز 🎁</p>
          <div className="wheel-container">
            <img
              src="/wheel.png"
              alt="Wheel"
              className={`wheel ${isSpinning ? "spinning" : ""}`}
            />
          </div>
          <button
            className="spin-btn"
            onClick={spinWheel}
            disabled={isSpinning}
          >
            {isSpinning ? "جاري الدوران..." : "لف العجلة"}
          </button>
        </>
      ) : (
        <p className="subtitle">لقد قمت بتجربة العجلة مسبقاً 🎉</p>
      )}

      {showDialog && prize && (
        <div className="dialog-overlay">
          <div className="dialog">
            <h2 style={{ direction: "rtl" }}>🎉 مبروك!</h2>
            <p style={{ direction: "rtl" }}>
              {localStorage.getItem("prize")
                ? "لقد جربت العجلة من قبل وربحت:"
                : "لقد ربحت:"}
            </p>
            <p className="prize-title">{prize.title}</p>
            {prize.pic && (
              <img
                src={`${prize.pic}`}
                alt={prize.title}
                className="prize-img"
              />
            )}
            <button onClick={() => setShowDialog(false)}>إغلاق</button>
          </div>
        </div>
      )}
    </div>
  );
}
