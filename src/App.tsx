import React, { useState, useEffect } from "react";
import "./styles.css";

interface FloatingItem {
  id: number;
  emoji: string;
  left: string;
  size: string;
}

export default function App() {
  const [done, setDone] = useState(false);
  const [items, setItems] = useState<FloatingItem[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [noBtnStyle, setNoBtnStyle] = useState({ top: 0, left: 0 });

  const questions: string[] = [
    "პატარა კარგად დაფიქრდი იცოდე!! 😏",
    "გინდა კიდევ დაფიქრდე? 🤔",
    "საკმარისია იცოდე 💕",
    "ხომიცი უარი ვერ გამაჩერებს 😅",
    "მაინც ჩემი გოგო ხარ ❤️",
  ];

  useEffect(() => {
    if (done) {
      const interval = setInterval(() => {
        setItems((prev) => [
          ...prev,
          {
            id: Date.now(),
            emoji: ["❤️", "🌸", "🌹", "💖", "✨"][
              Math.floor(Math.random() * 5)
            ],
            left: Math.random() * 100 + "%",
            size: 20 + Math.random() * 25 + "px",
          },
        ]);
      }, 300);

      return () => clearInterval(interval);
    }
  }, [done]);

  const handleNo = () => {
    setQuestionIndex((prev) => {
      const next = (prev + 1) % questions.length;
      if (next === 0) setDone(true);
      return next;
    });

    const newTop = Math.random() * 50 - 25;
    const newLeft = Math.random() * 50 - 25;
    setNoBtnStyle({ top: newTop, left: newLeft });
  };

  return (
    <div className="container">
      {done &&
        items.map((item) => (
          <div
            key={item.id}
            className="float"
            style={{ left: item.left, fontSize: item.size }}
          >
            {item.emoji}
          </div>
        ))}

      <div className="box">
        {!done ? (
          <>
            <h1>Will you be my Valentine? ❤️</h1>
            <p style={{ color: "#ff4d6d" }}>{questions[questionIndex]}</p>

            <div style={{ position: "relative", height: "50px" }}>
              {/* YES ღილაკი სტაბილური */}
              <button id="yesBtn" onClick={() => setDone(true)}>
                YES
              </button>

              {/* NO ღილაკი მოძრაობს */}
              <button
                id="noBtn"
                onClick={handleNo}
                style={{
                  position: "absolute",
                  top: noBtnStyle.top,
                  left: noBtnStyle.left,
                  transition: "all 0.3s ease",
                }}
              >
                NO
              </button>
            </div>
          </>
        ) : (
          <div className="card">
            <img src="/ana.png" alt="My Love" className="photo" />
            <h2>💌 My Love 💌</h2>
            <p>
              აქ ადრე მეწერა პაემნის იდეა❤️ მაგრამ ეხლა უბრალოდ გეტყვი რომ💕
              მიყვარხარ უსასრულოდ 😘 როდესმე თუ შეგეშინდება და თავს მარტოსულად
              იგრძნობ დამირეკე 551 044 706
            </p>
            <p className="from">— სიყვარულით შენი ბიჭი ❤️</p>
          </div>
        )}
      </div>
    </div>
  );
}
