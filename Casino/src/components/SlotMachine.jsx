import { useState } from "react";
import Reel from "./Reel";
import Resultado from "./Resultado";

const simbolos = ["🐪", "👳🏿‍♂️", "🐘", "🍉", "🎻"];

const SlotMachine = () => {
  const [reels, setReels] = useState(["❓", "❓", "❓"]);
  const [resultado, setResultado] = useState(null);
  const [girando, setGirando] = useState(false);
  const [mostrarVideo, setMostrarVideo] = useState(false);
  const [mostrarMensajeFinal, setMostrarMensajeFinal] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

  const girar = () => {
    setGirando(true);
    setResultado(null);

    let contador = 0;

    const intervalo = setInterval(() => {
      const temp = [
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
      ];

      setReels(temp);
      contador++;

      if (contador > 10) {
        clearInterval(intervalo);

        const nuevosReels = [
          simbolos[Math.floor(Math.random() * simbolos.length)],
          simbolos[Math.floor(Math.random() * simbolos.length)],
          simbolos[Math.floor(Math.random() * simbolos.length)],
        ];

        setReels(nuevosReels);

        if (
          nuevosReels[0] === nuevosReels[1] &&
          nuevosReels[1] === nuevosReels[2]
        ) {
          ///setResultado("GANASTE ✡️");
          setMostrarVideo(true);
          setMostrarMensajeFinal(false); // reset
          setVideoKey((prev) => prev + 1); // fuerza reinicio del video
        } else {
          setResultado("Pतुम हार गए 💸💸💸");
          setMostrarVideo(false);
        }

        setGirando(false);
      }
    }, 100);
  };

  // 🎥 PANTALLA DE VIDEO
  if (mostrarVideo) {
    return (
      <div className="video-fullscreen">
        {!mostrarMensajeFinal && (
          <video
            key={videoKey}
            autoPlay
            muted
            playsInline
            onEnded={() => setMostrarMensajeFinal(true)}
          >
            <source src="/ganaste.mp4" type="video/mp4" />
          </video>
        )}

        {mostrarMensajeFinal && (
          <div className="pantalla-final">
            <h1>✡️ तुमने जीत लिया ✡️</h1>

            <button
              onClick={() => {
                setMostrarVideo(false);
                setMostrarMensajeFinal(false);
                setResultado(null);
              }}
            >
              कैसीनो पर वापस जाएँ
            </button>
          </div>
        )}
      </div>
    );
  }

  // 🎰 CASINO NORMAL
  return (
    <div className="casino-container">
      <div className="reels">
        {reels.map((simbolo, index) => (
          <Reel key={index} simbolo={simbolo} girando={girando} />
        ))}
      </div>

      <button onClick={girar} disabled={girando}>
        {girando ? "घूम रहा..." : "घुमाना"}
      </button>

      <Resultado resultado={resultado} />
    </div>
  );
};

export default SlotMachine;