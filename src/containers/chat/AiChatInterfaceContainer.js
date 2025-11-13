"use client";
import { useBarContext } from "@/context/BarContext";
import { AiChatInterface } from "@/components/chat/AiChatInterface";
import { MenuAppletContainer } from "@/containers/applets/MenuAppletContainer";
import { BillAppletContainer } from "@/containers/applets/BillAppletContainer";
import { SendDrinkAppletContainer } from "@/containers/applets/SendDrinkAppletContainer";
import { TableGridAppletContainer } from "@/containers/applets/TableGridAppletContainer";
import { WaiterCallAppletContainer } from "@/containers/applets/WaiterCallAppletContainer";
import { GamificationAppletContainer } from "@/containers/applets/GamificationAppletContainer";
import { KitchenOrderAppletContainer } from "@/containers/applets/KitchenOrderAppletContainer";
import { DashboardAppletContainer } from "@/containers/applets/DashboardAppletContainer";
import { StockAppletContainer } from "@/containers/applets/StockAppletContainer";
import { RatingAppletContainer } from "@/containers/applets/RatingAppletContainer";
import { WaiterPerformanceAppletContainer } from "@/containers/applets/WaiterPerformanceAppletContainer";
import { KitchenTimersAppletContainer } from "@/containers/applets/KitchenTimersAppletContainer";
import { TeamPerformanceAppletContainer } from "@/containers/applets/TeamPerformanceAppletContainer";
import { ReportsAppletContainer } from "@/containers/applets/ReportsAppletContainer";
import { GoalsAppletContainer } from "@/containers/applets/GoalsAppletContainer";
import { RankingBoardContainer } from "@/containers/applets/RankingBoardContainer";
import { LeaderboardContainer } from "@/containers/applets/LeaderboardContainer";
import { CoverChargeContainer } from "@/containers/applets/CoverChargeContainer";
import { TipsContainer } from "@/containers/applets/TipsContainer";
import { TestimonialsContainer } from "@/containers/applets/TestimonialsContainer";
import { ArtistNightContainer } from "@/containers/applets/ArtistNightContainer";

export function AiChatInterfaceContainer() {
  const { history, setHistory, role } = useBarContext();

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: role,
      content: text,
      applet: null,
    };

    setHistory((prev) => [...prev, userMessage]);
    simulateAIResponse(text);
  };

  const simulateAIResponse = (text) => {
    const command = text.toLowerCase().trim();
    let responseContent = "Não entendi o comando. Pode tentar de novo?";
    let applet = null;

    // Mapeamento de comandos para applets
    const commandMap = {
      "cardápio": { content: "Claro, aqui está o cardápio. Itens com estoque baixo estão marcados.", applet: "menu" },
      "conta": { content: "Esta é a sua conta atual. Você pode pagar o total ou dividir.", applet: "minha-conta" },
      "chamar garçom": { content: "O garçom já foi notificado e está a caminho!", applet: null },
      "enviar um drink": { content: "Que legal! Para qual mesa você gostaria de enviar um drink?", applet: "enviar-drink" },
      "avaliar": { content: "Obrigado pelo seu feedback! Por favor, avalie sua experiência.", applet: "avaliar" },
      "mesas": { content: "Este é o mapa de mesas atual. Clique em uma mesa para ver detalhes.", applet: "mesas" },
      "pedidos pendentes": { content: "Estes são os chamados de mesa pendentes.", applet: "chamados" },
      "minhas missões": { content: `Aqui está seu progresso de hoje. Continue assim!`, applet: "gamification" },
      "minha performance": { content: "Este é seu relatório de performance individual.", applet: "performance-garcom" },
      "pedidos cozinha": { content: "Estes são os pedidos pendentes na cozinha.", applet: "pedidos-cozinha" },
      "tempos de preparo": { content: "Aqui estão os tempos médios de preparo dos pratos no momento.", applet: "tempos-cozinha" },
      "estoque baixo": { content: "Estes itens da cozinha estão com estoque baixo.", applet: "estoque-cozinha" },
      "dashboard": { content: "Aqui está o dashboard de performance geral do bar em tempo real.", applet: "dashboard" },
      "performance da equipe": { content: "Este é o ranking de performance da equipe de atendimento.", applet: "performance-equipe" },
      "definir metas": { content: "Estas são as metas (KRs) ativas para o período. Clique para editar.", applet: "metas" },
      "relatórios": { content: "Aqui estão os relatórios gerenciais disponíveis para download.", applet: "relatorios" },
      "estoque": { content: "Este é o status completo do inventário (Bar e Cozinha).", applet: "estoque-geral" },
      "ver ranking": { content: "Aqui está o ranking atual da equipe.", applet: "ranking-board" },
      "ver ranking global": { content: "Aqui está o board de liderança completo.", applet: "leaderboard" },
      "ver couvert": { content: "Aqui está a informação sobre o couvert artístico.", applet: "cover-charge" },
      "deixar gorjeta": { content: "Que gentil! Para quem você gostaria de deixar uma gorjeta?", applet: "tips" },
      "deixar depoimento": { content: "Obrigado! Compartilhe sua experiência conosco.", applet: "testimonials" },
      "ver artista": { content: "Aqui está a programação do artista da noite.", applet: "artist-night" },
    };

    const matchedCommand = Object.keys(commandMap).find(cmd => command.includes(cmd));
    if (matchedCommand) {
      const response = commandMap[matchedCommand];
      responseContent = response.content;
      applet = response.applet;
    }

    const aiMessage = {
      id: `ai-${Date.now()}`,
      role: "ai",
      content: responseContent,
      applet: applet,
    };

    setTimeout(() => {
      setHistory((prev) => [...prev, aiMessage]);
    }, 500);
  };

  const renderApplet = (appletName) => {
    const appletMap = {
      "menu": <MenuAppletContainer />,
      "minha-conta": <BillAppletContainer />,
      "enviar-drink": <SendDrinkAppletContainer />,
      "mesas": <TableGridAppletContainer />,
      "chamados": <WaiterCallAppletContainer />,
      "gamification": <GamificationAppletContainer />,
      "pedidos-cozinha": <KitchenOrderAppletContainer />,
      "dashboard": <DashboardAppletContainer />,
      "estoque-geral": <StockAppletContainer />,
      "estoque-cozinha": <StockAppletContainer category="cozinha" />,
      "avaliar": <RatingAppletContainer />,
      "performance-garcom": <WaiterPerformanceAppletContainer />,
      "tempos-cozinha": <KitchenTimersAppletContainer />,
      "performance-equipe": <TeamPerformanceAppletContainer />,
      "relatorios": <ReportsAppletContainer />,
      "metas": <GoalsAppletContainer />,
      "ranking-board": <RankingBoardContainer />,
      "leaderboard": <LeaderboardContainer />,
      "cover-charge": <CoverChargeContainer />,
      "tips": <TipsContainer />,
      "testimonials": <TestimonialsContainer />,
      "artist-night": <ArtistNightContainer />,
    };

    return appletMap[appletName] || null;
  };

  return (
    <AiChatInterface 
      history={history}
      onSend={handleSend}
      renderApplet={renderApplet}
    />
  );
}

