import { createContext, useContext } from "react";

export type NotificationType = "success" | "error" | "warning" | "info";

export interface NotificationContextData {
  pushNotify: (message: string, type?: NotificationType, duration?: number) => void;
}

export const NotificationContext = createContext<NotificationContextData | undefined>(
  undefined
);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification deve ser usado dentro de NotificationProvider"
    );
  }
  return context;
};