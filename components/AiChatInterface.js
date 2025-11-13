"use client";
import React, { useState, useEffect, useRef, useContext } from "react";
import { BarContext } from "../context/BarContext";
import { ROLES_CONFIG } from "../config/roles";
import { ChatMessage } from "./Chat/ChatMessage";
import { ChatInput } from "./Chat/ChatInput";

export function AiChatInterface() {
  const { role, history, setHistory, setModal } = useContext(BarContext);
  const [input, setInput] = useState("");
  const historyRef = useRef(null);

  const currentRoleConfig = ROLES_CONFIG[role];

  useEffect(() => {
    // Scroll para o fim do chat
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [history]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: `user-${history.length}`,
      role: role,
      content: text,
      applet: null,
    };

    setHistory((prev) => [...prev, userMessage]);
    setInput("");
    simulateAIResponse(text);
  };

  const handleTagClick = (command) => {
    handleSend(command);
  };

  const simulateAIResponse = (text) => {
    const command = text.toLowerCase().trim();
    let responseContent = "Não entendi o comando. Pode tentar de novo?";
    let applet = null;

    // Lógica da "IA"
    if (command.includes("cardápio")) {
      responseContent =
        "Claro, aqui está o cardápio. Itens com estoque baixo estão marcados.";
      applet = "menu";
    } else if (command.includes("conta")) {
      responseContent =
        "Esta é a sua conta atual. Você pode pagar o total ou dividir.";
      applet = "minha-conta";
    } else if (command.includes("chamar garçom")) {
      responseContent = "O garçom já foi notificado e está a caminho!";
      applet = null;
    } else if (command.includes("enviar um drink")) {
      responseContent =
        "Que legal! Para qual mesa você gostaria de enviar um drink?";
      applet = "enviar-drink";
    } else if (command.includes("avaliar")) {
      responseContent =
        "Obrigado pelo seu feedback! Por favor, avalie sua experiência.";
      applet = "avaliar";
    } else if (command.includes("mesas")) {
      responseContent =
        "Este é o mapa de mesas atual. Clique em uma mesa para ver detalhes.";
      applet = "mesas";
    } else if (command.includes("pedidos pendentes")) {
      responseContent = "Estes são os chamados de mesa pendentes.";
      applet = "chamados";
    } else if (command.includes("minhas missões")) {
      responseContent = `Aqui está seu progresso de hoje, ${currentRoleConfig.nome}. Continue assim!`;
      applet = "gamification";
    } else if (command.includes("minha performance")) {
      responseContent = "Este é seu relatório de performance individual.";
      applet = "performance-garcom";
    } else if (command.includes("pedidos cozinha")) {
      responseContent = "Estes são os pedidos pendentes na cozinha.";
      applet = "pedidos-cozinha";
    } else if (command.includes("tempos de preparo")) {
      responseContent =
        "Aqui estão os tempos médios de preparo dos pratos no momento.";
      applet = "tempos-cozinha";
    } else if (command.includes("estoque baixo")) {
      responseContent = "Estes itens da cozinha estão com estoque baixo.";
      applet = "estoque-cozinha";
    } else if (command.includes("dashboard")) {
      responseContent =
        "Aqui está o dashboard de performance geral do bar em tempo real.";
      applet = "dashboard";
    } else if (command.includes("performance da equipe")) {
      responseContent =
        "Este é o ranking de performance da equipe de atendimento.";
      applet = "performance-equipe";
    } else if (command.includes("definir metas")) {
      responseContent =
        "Estas são as metas (KRs) ativas para o período. Clique para editar.";
      applet = "metas";
    } else if (command.includes("relatórios")) {
      responseContent =
        "Aqui estão os relatórios gerenciais disponíveis para download.";
      applet = "relatorios";
    } else if (command.includes("estoque")) {
      responseContent =
        "Este é o status completo do inventário (Bar e Cozinha).";
      applet = "estoque-geral";
    } else if (command.includes("ajuda")) {
      responseContent =
        "Claro! Você pode usar as tags abaixo ou digitar comandos como 'ver mesas', 'cardápio' ou 'dashboard'.";
      applet = null;
    }

    const aiMessage = {
      id: `ai-${history.length}`,
      role: "ai",
      content: responseContent,
      applet: applet,
    };

    setTimeout(() => {
      setHistory((prev) => [...prev, aiMessage]);
    }, 500);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div ref={historyRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {history.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>
      <ChatInput
        onSend={handleSend}
        input={input}
        setInput={setInput}
        tags={currentRoleConfig.tags}
        onTagClick={handleTagClick}
      />
    </div>
  );
}



