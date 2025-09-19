// contexts/NotificationContext.jsx
import React, { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      ...notification,
      timestamp: Date.now(),
    };

    console.log("Adding notification:", newNotification);
    setNotifications((prev) => [...prev, newNotification]);

    // Auto remove after delay
    setTimeout(() => {
      removeNotification(id);
    }, notification.duration || 5000);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const showSuccess = (message, title = "Success") => {
    addNotification({
      type: "success",
      title,
      message,
      duration: 4000,
    });
  };

  const showError = (message, title = "Error") => {
    addNotification({
      type: "error",
      title,
      message,
      duration: 6000,
    });
  };

  const showWarning = (message, title = "Warning") => {
    addNotification({
      type: "warning",
      title,
      message,
      duration: 5000,
    });
  };

  const showInfo = (message, title = "Info") => {
    addNotification({
      type: "info",
      title,
      message,
      duration: 4000,
    });
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        removeNotification,
      }}
    >
      {children}
      <div className="notification-container">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification-toast notification-${notification.type}`}
          >
            <div className="notification-header">
              <span className="notification-title">{notification.title}</span>
              <button
                className="notification-close"
                onClick={() => removeNotification(notification.id)}
              >
                ×
              </button>
            </div>
            <div className="notification-message">{notification.message}</div>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

// REMOVE THESE DUPLICATE COMPONENTS - THEY ARE CAUSING THE PROBLEM
// const NotificationContainer = () => {
//   const { notifications, removeNotification } = useNotification();

//   return (
//     <div className="notification-container">
//       {notifications.map((notification) => (
//         <NotificationToast
//           key={notification.id}
//           notification={notification}
//           onClose={() => removeNotification(notification.id)}
//         />
//       ))}
//     </div>
//   );
// };

// const NotificationToast = ({ notification, onClose }) => {
//   const { type, title, message } = notification;

//   return (
//     <div className={`notification-toast notification-${type}`}>
//       <div className="notification-header">
//         <span className="notification-title">{title}</span>
//         <button className="notification-close" onClick={onClose}>
//           ×
//         </button>
//       </div>
//       <div className="notification-message">{message}</div>
//     </div>
//   );
// };

export default NotificationContext;
