"use client";
import { Bot, User, Coffee, ChefHat, Shield, Mic } from "lucide-react";

const roleIconMap = {
  cliente: User,
  garcom: Coffee,
  cozinha: ChefHat,
  gerente: Shield,
  artista: Mic,
};

export function ChatMessage({ message, renderApplet }) {
  const { role, content } = message;
  const isAI = role === "ai";
  
  // Cores e estilos baseados na role
  const getRoleStyles = () => {
    if (isAI) {
      return {
        bgColor: "bg-slate-800",
        textColor: "text-gray-100",
        iconColor: "text-cyan-400",
        align: "items-start",
        iconOrder: "order-1",
        textOrder: "order-2",
        textAlign: "text-left"
      };
    }
    
    // Cores por role
    const roleColors = {
      cliente: { bg: "bg-cyan-900/50", text: "text-cyan-400" },
      garcom: { bg: "bg-amber-900/50", text: "text-amber-400" },
      cozinha: { bg: "bg-red-900/50", text: "text-red-400" },
      gerente: { bg: "bg-green-900/50", text: "text-green-400" },
      artista: { bg: "bg-purple-900/50", text: "text-purple-400" },
    };
    
    const colors = roleColors[role] || roleColors.cliente;
    
    return {
      bgColor: colors.bg,
      textColor: "text-gray-100",
      iconColor: colors.text,
      align: "items-end",
      iconOrder: "order-2",
      textOrder: "order-1",
      textAlign: "text-right"
    };
  };

  const styles = getRoleStyles();
  const Icon = isAI ? Bot : (roleIconMap[role] || User);

  return (
    <div className={`flex flex-col ${styles.align}`}>
      <div className="flex items-start gap-3 max-w-2xl">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${styles.bgColor} ${styles.iconOrder}`}
        >
          <Icon className={`w-6 h-6 ${styles.iconColor}`} />
        </div>
        <div className={`flex flex-col ${styles.textOrder} ${styles.textAlign}`}>
          <div className={`p-4 rounded-xl ${styles.bgColor}`}>
            <p className={styles.textColor}>{content}</p>
          </div>
          {message.applet && renderApplet && (
            <div
              className={`mt-3 p-4 rounded-xl border border-slate-700 ${styles.bgColor} w-full`}
            >
              {renderApplet(message.applet)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

