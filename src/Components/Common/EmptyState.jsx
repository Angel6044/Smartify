const EmptyState = ({ message, actionText, onAction }) => {
  return (
    <div className="empty-state">
      <h3>{message}</h3>
      {actionText && onAction && (
        <button onClick={onAction} className="action-button">
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;