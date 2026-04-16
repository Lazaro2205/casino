const Reel = ({ simbolo, girando }) => {
  return (
    <div className={`reel ${girando ? "spin" : ""}`}>
      {simbolo}
    </div>
  );
};

export default Reel;