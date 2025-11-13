"use client";
import { ChevronUp, Check } from "lucide-react";

export function RoleSwitcher({
  currentRole,
  roles,
  onRoleChange,
  isOpen,
  setIsOpen,
}) {
  return (
    <div className="relative">
      {isOpen && (
        <div className="absolute bottom-12 left-0 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-20">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.key}
                onClick={() => {
                  onRoleChange(role.key);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-700 ${
                  currentRole === role.name ? "text-cyan-400" : "text-white"
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-5 h-5 ${
                      currentRole === role.name ? `text-${role.color}` : ""
                    }`}
                  />
                )}
                <span>{role.name}</span>
                {currentRole === role.name && (
                  <Check className="w-5 h-5 ml-auto" />
                )}
              </button>
            );
          })}
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-cyan-800/50 text-cyan-300 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-cyan-700/50"
      >
        {currentRole && <span>{currentRole}</span>}
        <ChevronUp
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        />
      </button>
    </div>
  );
}
