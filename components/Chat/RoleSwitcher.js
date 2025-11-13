"use client";
import React, { useState, useContext } from "react";
import { ChevronUp, Check } from "lucide-react";
import { BarContext } from "../../context/BarContext";
import { ROLES_CONFIG } from "../../config/roles";

export function RoleSwitcherDropUp() {
  const { role, setRole } = useContext(BarContext);
  const [isOpen, setIsOpen] = useState(false);
  const currentRoleConfig = ROLES_CONFIG[role];
  const CurrentIcon = currentRoleConfig.icone;

  return (
    <div className="relative">
      {isOpen && (
        <div className="absolute bottom-12 left-0 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-20">
          {Object.keys(ROLES_CONFIG).map((roleKey) => {
            const config = ROLES_CONFIG[roleKey];
            const Icon = config.icone;
            return (
              <button
                key={roleKey}
                onClick={() => {
                  setRole(roleKey);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-700 ${
                  role === roleKey ? "text-cyan-400" : "text-white"
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${role === roleKey ? config.cor : ""}`}
                />
                <span>{config.nome}</span>
                {role === roleKey && <Check className="w-5 h-5 ml-auto" />}
              </button>
            );
          })}
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-cyan-800/50 text-cyan-300 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-cyan-700/50"
      >
        <CurrentIcon className="w-5 h-5" />
        <span>{currentRoleConfig.nome}</span>
        <ChevronUp
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        />
      </button>
    </div>
  );
}

