import "./Loader.css";

function Loader({ fullScreen = false }) {
  return (
    <div className={fullScreen ? "loader-overlay" : "loader-inline"}>
      <span className="loader"></span>
    </div>
  );
}

export default Loader;
