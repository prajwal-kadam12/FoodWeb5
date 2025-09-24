import { useState, useEffect } from "react";

interface NotificationToastProps {
  message?: string;
  type?: "success" | "error" | "info" | "warning";
  duration?: number;
  show?: boolean;
  onHide?: () => void;
}

export default function NotificationToast({ 
  message = "Operation completed successfully!",
  type = "success",
  duration = 3000,
  show = false,
  onHide 
}: NotificationToastProps) {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    setVisible(show);
    
    if (show && duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false);
        onHide?.();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [show, duration, onHide]);

  const getToastStyles = () => {
    const baseStyles = "fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-transform duration-300";
    const typeStyles = {
      success: "bg-accent text-accent-foreground",
      error: "bg-destructive text-destructive-foreground", 
      warning: "bg-yellow-500 text-white",
      info: "bg-primary text-primary-foreground",
    };
    
    return `${baseStyles} ${typeStyles[type]} ${visible ? 'translate-x-0' : 'translate-x-full'}`;
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return "✓";
      case "error":
        return "✕";
      case "warning":
        return "⚠";
      case "info":
        return "ℹ";
      default:
        return "✓";
    }
  };

  if (!visible && !show) return null;

  return (
    <div 
      className={getToastStyles()}
      data-testid="notification-toast"
    >
      <div className="flex items-center space-x-3">
        <span className="text-lg">{getIcon()}</span>
        <span className="font-medium">{message}</span>
        <button 
          onClick={() => {
            setVisible(false);
            onHide?.();
          }}
          className="ml-4 hover:opacity-70"
          data-testid="button-close-notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
