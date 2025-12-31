import { useState } from "react";
import { notifications as initialData } from "../../data/notifications";
import NotificationItem from "./NotificationItem";
import "./Notifications.css";

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialData);

  const today = notifications.filter(n => n.date === "today");
  const week = notifications.filter(n => n.date === "week");

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev =>
      prev.filter(n => n.id !== id)
    );
  };

  return (
    <div className="notifications">
      <h4>Today</h4>
      {today.map(n => (
        <NotificationItem
          key={n.id}
          data={n}
          onRead={markAsRead}
          onDelete={deleteNotification}
        />
      ))}

      <h4>This Week</h4>
      {week.map(n => (
        <NotificationItem
          key={n.id}
          data={n}
          onRead={markAsRead}
          onDelete={deleteNotification}
        />
      ))}
    </div>
  );
};

export default Notifications;
