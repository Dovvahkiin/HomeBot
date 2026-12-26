import "../styles/titleBar.css";

const TitleBar = ({ title }) => {
  return (
    <header className="title-bar">
      <div className="title-bar-content ">
        <span className="title">{title}</span>
      </div>
      <div className="control-buttons">
        <button className="minimize-btn">−</button>
        <button className="close-btn">✕</button>
      </div>
    </header>
  );
};

export default TitleBar;
