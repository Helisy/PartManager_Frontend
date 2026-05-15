import { type ReactNode, useState, useCallback } from "react";
import { NotificationContext, type NotificationType } from "../hooks/useNotification";

import { FaCheck, FaXmark, FaExclamation, FaInfo } from "react-icons/fa6";
import type { IconType } from "react-icons";

interface Notification {
  id: string;
  message: string;
  type: NotificationType;
}

interface ProviderProps {
  children: ReactNode;
}

export const NotificationProvider = ({ children }: ProviderProps) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const pushNotify = useCallback(
    (message: string, type: NotificationType = "info", duration = 5000) => {
      const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).substring(2) + Date.now().toString(36);
        
      const newNotification: Notification = { id, message, type };

      setNotifications((prev) => [...prev, newNotification]);

      setTimeout(() => removeNotification(id), duration);
    },
    []
  );

  return (
    <NotificationContext.Provider value={{ pushNotify }}>
      {children}

      {/* Container de notificações */}
      <div className="fixed bottom-5 right-5 z-50 space-y-3">
        {notifications.map((notification) => {
          const { icon: Icon, bg, border, iconBg } = getNotificationStyle(notification.type);
          return (
            <div
            key={notification.id}
            className={`${bg} border ${border} min-w-62.5 max-w-90 rounded-lg p-2 shadow-lg animate-slide-in flex items-center gap-4 text-sm/tight`}>
            <Icon className={`text-4xl ${iconBg} p-1 text-white rounded-md`} />
            <div>
              {notification.message}
            </div>
          </div>
          )
        })}
      </div>
    </NotificationContext.Provider>
  );
};

type NotificationStyle = {
  icon: IconType;
  bg: string;
  border: string;
  iconBg: string;
};

function getNotificationStyle(type: NotificationType): NotificationStyle {
  switch (type) {
    case "success":
      return {
        icon: FaCheck,
        bg: "bg-green-100",
        border: "border-green-400",
        iconBg: "bg-green-400",
      };

    case "error":
      return {
        icon: FaXmark,
        bg: "bg-red-100",
        border: "border-red-400",
        iconBg: "bg-red-400",
      };

    case "warning":
      return {
        icon: FaExclamation,
        bg: "bg-yellow-100",
        border: "border-yellow-400",
        iconBg: "bg-yellow-400",
      };

    case "info":
    default:
      return {
        icon: FaInfo,
        bg: "bg-blue-100",
        border: "border-blue-400",
        iconBg: "bg-blue-400",
      };
  }
}

