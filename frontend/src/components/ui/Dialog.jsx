import "../../styles/ui/Dialog.css";

// Click on the dark background closes it. simple
const Dialog = ({ title, onClose, children }) => {
  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <h3 className="dialog-title">{title}</h3>
        {children}
      </div>
    </div>
  );
};

export default Dialog;
