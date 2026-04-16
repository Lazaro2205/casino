const Resultado = ({ resultado }) => {
  if (!resultado) return null;

  const esGanador = resultado.includes("GANASTE");

  return (
    <h2
      className={`
        resultado 
        ${esGanador ? "ganar jackpot" : ""}
      `}
    >
      {resultado}
    </h2>
  );
};

export default Resultado;