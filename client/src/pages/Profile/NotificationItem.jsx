import { useState } from "react";
import { MoreHorizontal } from "lucide-react";

const NotificationItem = ({ data, onRead, onDelete }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`notification-item ${data.read ? "read" : ""}`}>
      <div className="dot" />
      <p>{data.message}</p>

      <div className="menu">
        <MoreHorizontal onClick={() => setOpen(!open)} />

        {open && (
          <div className="dropdown">
            {!data.read && (
              <button onClick={() => onRead(data.id)}>
                Mark as read
              </button>
            )}
            <button onClick={() => onDelete(data.id)}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationItem;
