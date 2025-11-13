"use client";
import { useState } from "react";
import { useBarContext } from "@/context/BarContext";
import { RoleSwitcher } from "@/components/chat/RoleSwitcher";
import { User, Coffee, ChefHat, Shield, Mic } from "lucide-react";

const iconMap = {
  User,
  Coffee,
  ChefHat,
  Shield,
  Mic,
};

// Configuração de roles (hardcoded por enquanto, será carregado do JSON depois)
const ROLES_CONFIG = {
  cliente: { name: "Cliente", icon: User, color: "cyan-400" },
  garcom: { name: "Garçom", icon: Coffee, color: "amber-400" },
  cozinha: { name: "Cozinha", icon: ChefHat, color: "red-400" },
  gerente: { name: "Gerente", icon: Shield, color: "green-400" },
  artista: { name: "Artista", icon: Mic, color: "purple-400" },
};

export function RoleSwitcherContainer() {
  const { role, setRole } = useBarContext();
  const [isOpen, setIsOpen] = useState(false);
  
  const roles = Object.entries(ROLES_CONFIG).map(([key, config]) => ({
    key,
    name: config.name,
    icon: iconMap[config.icon] || User,
    color: config.color,
  }));
  
  const currentRoleData = roles.find(r => r.key === role) || roles[0];
  
  return (
    <RoleSwitcher
      currentRole={currentRoleData?.name}
      roles={roles}
      onRoleChange={setRole}
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    />
  );
}

