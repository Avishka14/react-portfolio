import "./GridBackground.css";

const GridBackground = ({ children, className = "" }) => {
  return (
    <div className={`grid-background ${className}`}>
      {children}
    </div>
  );
};

export default GridBackground;