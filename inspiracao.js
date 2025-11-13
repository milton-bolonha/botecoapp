"use client";
import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
} from "react";
import {
  Bot,
  User,
  CornerDownLeft,
  Circle,
  Sparkles,
  Zap,
  Users,
  Shield,
  Radio,
  Boxes,
  Layout,
  Settings,
  Award,
  TrendingUp,
  Map,
  Play,
  HelpCircle,
  ArrowRight,
  Star,
  Trophy,
  CheckCircle,
  Lock,
  DollarSign,
  Package,
  BarChart2,
  Coffee,
  ChevronUp,
  ChevronDown,
  ListOrdered,
  Clipboard,
  ShoppingCart,
  X,
  Send,
  Bell,
  Grid,
  Clock,
  ChefHat,
  LogOut,
  Target,
  Calendar,
  Download,
  AlertCircle,
  TrendingDown,
  Check,
} from "lucide-react";

// --- Configuração Central de Roles (Perfis) ---
const ROLES_CONFIG = {
  cliente: {
    nome: "Cliente",
    icone: User,
    cor: "text-cyan-400",
    corBg: "bg-cyan-900/50",
    tags: [
      { nome: "Cardápio", icone: Layout, command: "ver cardápio" },
      { nome: "Minha Conta", icone: ShoppingCart, command: "ver minha conta" },
      { nome: "Chamar Garçom", icone: Bell, command: "chamar garçom" },
      { nome: "Enviar um Drink", icone: Award, command: "enviar um drink" },
      { nome: "Avaliar", icone: Star, command: "avaliar" },
    ],
  },
  garcom: {
    nome: "Garçom",
    icone: Coffee,
    cor: "text-amber-400",
    corBg: "bg-amber-900/50",
    tags: [
      { nome: "Ver Mesas", icone: Grid, command: "ver mesas" },
      {
        nome: "Pedidos Pendentes",
        icone: Clock,
        command: "ver pedidos pendentes",
      },
      { nome: "Minhas Missões", icone: Trophy, command: "minhas missões" },
      { nome: "Performance", icone: TrendingUp, command: "minha performance" },
    ],
  },
  cozinha: {
    nome: "Cozinha",
    icone: ChefHat,
    cor: "text-red-400",
    corBg: "bg-red-900/50",
    tags: [
      {
        nome: "Pedidos a Fazer",
        icone: ListOrdered,
        command: "ver pedidos cozinha",
      },
      { nome: "Tempos", icone: Calendar, command: "ver tempos de preparo" },
      { nome: "Estoque Baixo", icone: Package, command: "ver estoque baixo" },
    ],
  },
  gerente: {
    nome: "Gerente",
    icone: Shield,
    cor: "text-green-400",
    corBg: "bg-green-900/50",
    tags: [
      { nome: "Dashboard", icone: BarChart2, command: "ver dashboard" },
      {
        nome: "Performance da Equipe",
        icone: Users,
        command: "performance da equipe",
      },
      { nome: "Definir Metas", icone: Target, command: "definir metas" },
      { nome: "Relatórios", icone: Download, command: "relatórios" },
      { nome: "Estoque", icone: Package, command: "ver estoque" },
    ],
  },
};

// --- Mensagem Inicial ---
const WELCOME_MESSAGE = {
  id: "ai-welcome",
  role: "ai",
  content: "Olá! Eu sou a IA do BarOS. Como posso ajudar?",
  applet: null,
};

// --- Estado Global (Context) ---
const BarContext = createContext();

const MOCK_DATA = {
  menuItems: [
    { id: 1, name: "Cerveja IPA", price: 18, stock: 50, category: "bar" },
    { id: 2, name: "Drink Clássico", price: 32, stock: 30, category: "bar" },
    { id: 3, name: "Refrigerante", price: 8, stock: 100, category: "bar" },
    { id: 4, name: "Água Mineral", price: 6, stock: 100, category: "bar" },
    {
      id: 5,
      name: "Porção de Fritas",
      price: 45,
      stock: 20,
      category: "cozinha",
    },
    { id: 6, name: "Polvo Grelhado", price: 85, stock: 8, category: "cozinha" },
    {
      id: 7,
      name: "Hambúrguer da Casa",
      price: 52,
      stock: 30,
      category: "cozinha",
    },
  ],
  tables: [
    { id: 1, status: "livre", cliente: null, items: [] },
    {
      id: 2,
      status: "ocupada",
      cliente: "Mesa 2 (Ana)",
      items: [{ id: 1, name: "Cerveja IPA", qty: 2, price: 18 }],
    },
    {
      id: 3,
      status: "pedindo",
      cliente: "Mesa 3 (Marcos)",
      items: [{ id: 5, name: "Porção de Fritas", qty: 1, price: 45 }],
    },
    {
      id: 4,
      status: "pagando",
      cliente: "Mesa 4 (Julia)",
      items: [
        { id: 2, name: "Drink Clássico", qty: 2, price: 32 },
        { id: 7, name: "Hambúrguer da Casa", qty: 2, price: 52 },
      ],
    },
    { id: 5, status: "livre", cliente: null, items: [] },
    {
      id: 6,
      status: "ocupada",
      cliente: "Mesa 6 (Leo)",
      items: [{ id: 6, name: "Polvo Grelhado", qty: 1, price: 85 }],
    },
  ],
  kitchenOrders: [
    {
      id: 101,
      table: 3,
      items: [{ name: "Porção de Fritas", qty: 1 }],
      status: "pendente",
    },
    {
      id: 102,
      table: 4,
      items: [{ name: "Hambúrguer da Casa", qty: 2 }],
      status: "preparando",
    },
    {
      id: 103,
      table: 6,
      items: [{ name: "Polvo Grelhado", qty: 1 }],
      status: "pendente",
    },
  ],
  waiterCalls: [{ id: 1, table: 3, time: "2m atrás" }],
  waiterPerformance: {
    xp: 1250,
    level: 12,
    xpToNextLevel: 100,
    dailyMissions: [
      {
        id: 1,
        text: "Vender 2x 'Polvo Grelhado' (Item em Destaque)",
        completed: true,
        xp: 50,
      },
      {
        id: 2,
        text: "Receber uma avaliação 5 estrelas",
        completed: false,
        xp: 75,
      },
      { id: 3, text: "Atender 5 chamados de mesa", completed: false, xp: 30 },
    ],
  },
  teamPerformance: [
    { id: 1, nome: "Ana Silva", avatar: "👩‍💻", sales: 1250.5, rating: 4.8 },
    { id: 2, nome: "Carlos Santos", avatar: "👨‍💻", sales: 980.0, rating: 4.5 },
    { id: 3, nome: "Maria Costa", avatar: "👩‍🔧", sales: 1100.2, rating: 4.9 },
  ],
  goals: [
    {
      id: 1,
      text: "Aumentar ticket médio para R$ 120,00",
      current: 115.5,
      target: 120,
      unit: "BRL",
    },
    {
      id: 2,
      text: "Reduzir tempo de preparo da cozinha para < 15min",
      current: 18.2,
      target: 15,
      unit: "min",
    },
    {
      id: 3,
      text: "Zerar estoque de 'Polvo Grelhado' hoje",
      current: 8,
      target: 0,
      unit: "un",
    },
  ],
  reports: [
    { id: 1, name: "Fechamento Diário - 12/11/2025", date: "Hoje" },
    { id: 2, name: "Vendas Semanais (Semana 45)", date: "Esta Semana" },
    { id: 3, name: "Inventário Mensal - Outubro", date: "Mês Passado" },
  ],
  kitchenTimers: [
    { orderId: 102, item: "Hambúrguer da Casa (x2)", time: "08:12" },
    { orderId: 101, item: "Porção de Fritas (x1)", time: "03:45" },
    { orderId: 103, item: "Polvo Grelhado (x1)", time: "01:15" },
  ],
};

function BarProvider({ children }) {
  const [role, setRole] = useState("cliente");
  const [history, setHistory] = useState([WELCOME_MESSAGE]);
  const [modal, setModal] = useState(null); // ex: { type: 'table', tableId: 2 }
  const [data, setData] = useState(MOCK_DATA);

  // Derivando estado do mock data para simulação
  const {
    menuItems,
    tables,
    kitchenOrders,
    waiterCalls,
    waiterPerformance,
    teamPerformance,
    goals,
    reports,
    kitchenTimers,
  } = data;
  const { xp, level } = waiterPerformance;

  const state = {
    role,
    setRole,
    history,
    setHistory,
    modal,
    setModal,
    menuItems,
    tables,
    kitchenOrders,
    waiterCalls,
    xp,
    level,
    waiterPerformance,
    teamPerformance,
    goals,
    reports,
    kitchenTimers,

    // Funções de Ação (simuladas)
    updateTableStatus: (tableId, status) => {
      setData((prev) => ({
        ...prev,
        tables: prev.tables.map((t) =>
          t.id === tableId ? { ...t, status } : t
        ),
      }));
    },
    updateOrderStatus: (orderId, status) => {
      setData((prev) => ({
        ...prev,
        kitchenOrders: prev.kitchenOrders.map((o) =>
          o.id === orderId ? { ...o, status } : o
        ),
      }));
    },
    completeMission: (missionId) => {
      setData((prev) => ({
        ...prev,
        waiterPerformance: {
          ...prev.waiterPerformance,
          dailyMissions: prev.waiterPerformance.dailyMissions.map((m) =>
            m.id === missionId ? { ...m, completed: true } : m
          ),
          xp:
            prev.waiterPerformance.xp +
            (prev.waiterPerformance.dailyMissions.find(
              (m) => m.id === missionId
            )?.xp || 0),
        },
      }));
    },
  };

  return <BarContext.Provider value={state}>{children}</BarContext.Provider>;
}

// --- Componente Principal da App ---
export default function App() {
  return (
    <BarProvider>
      <div className="h-screen w-screen flex flex-col bg-slate-950 font-sans text-gray-200">
        <AiChatInterface />
        <AppModals />
      </div>
    </BarProvider>
  );
}

// --- Interface de Chat (Coração do App) ---
function AiChatInterface() {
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

// --- Componentes de UI do Chat ---

function ChatMessage({ message }) {
  const { role, content, applet } = message;
  const { setModal } = useContext(BarContext);
  const isAI = role === "ai";
  const currentRoleConfig =
    ROLES_CONFIG[isAI ? "ai" : role] || ROLES_CONFIG.cliente;

  const Icon = isAI ? Bot : currentRoleConfig.icone;
  const bgColor = isAI ? "bg-slate-800" : currentRoleConfig.corBg;
  const align = isAI ? "items-start" : "items-end";
  const iconOrder = isAI ? "order-1" : "order-2";
  const textOrder = isAI ? "order-2" : "order-1";
  const textAlign = isAI ? "text-left" : "text-right";

  const renderApplet = () => {
    if (!applet) return null;

    switch (applet) {
      case "menu":
        return <MenuApplet />;
      case "minha-conta":
        return <BillApplet />;
      case "enviar-drink":
        return <SendDrinkApplet />;
      case "mesas":
        return (
          <TableGridApplet
            onTableClick={(id) => setModal({ type: "table", tableId: id })}
          />
        );
      case "chamados":
        return <WaiterCallApplet />;
      case "gamification":
        return <GamificationApplet />;
      case "pedidos-cozinha":
        return <KitchenOrderApplet />;
      case "dashboard":
        return <DashboardApplet />;
      case "estoque-geral":
        return <StockApplet />;
      case "estoque-cozinha":
        return <StockApplet category="cozinha" />;
      case "avaliar":
        return <RatingApplet />;
      case "performance-garcom":
        return <WaiterPerformanceApplet />;
      case "tempos-cozinha":
        return <KitchenTimersApplet />;
      case "performance-equipe":
        return <TeamPerformanceApplet />;
      case "relatorios":
        return <ReportsApplet />;
      case "metas":
        return <GoalsApplet />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex flex-col ${align}`}>
      <div className="flex items-start gap-3 max-w-2xl">
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${bgColor} ${iconOrder}`}
        >
          <Icon className={`w-6 h-6 ${currentRoleConfig.cor}`} />
        </div>
        <div className={`flex flex-col ${textOrder} ${textAlign}`}>
          <div className={`p-4 rounded-xl ${bgColor}`}>
            <p className="text-gray-100">{content}</p>
          </div>
          {applet && (
            <div
              className={`mt-3 p-4 rounded-xl border border-slate-700 ${bgColor} w-full`}
            >
              {renderApplet()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChatInput({ onSend, input, setInput, tags, onTagClick }) {
  return (
    <div className="sticky bottom-0 bg-slate-950/90 backdrop-blur-md p-4 border-t border-slate-700/50">
      <div className="flex items-end gap-2 mb-3 px-2">
        <RoleSwitcherDropUp />
        <div className="h-8 w-px bg-slate-700"></div>

        <div
          className="flex-1 overflow-x-auto pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex items-center gap-2">
            {tags.map((tag) => (
              <ActionTag
                key={tag.command}
                tag={tag}
                onClick={() => onTagClick(tag.command)}
              />
            ))}
          </div>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSend(input);
        }}
        className="flex items-center gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite seu pedido ou comando..."
          className="flex-1 bg-slate-800 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <button
          type="submit"
          className="w-12 h-12 flex-shrink-0 bg-cyan-600 rounded-full flex items-center justify-center text-white transition-colors hover:bg-cyan-500 active:scale-95"
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
}

function ActionTag({ tag, onClick }) {
  const Icon = tag.icone;
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 flex items-center gap-2 bg-slate-800 text-gray-300 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors hover:bg-slate-700 hover:text-white"
    >
      <Icon className="w-4 h-4" />
      <span>{tag.nome}</span>
    </button>
  );
}

function RoleSwitcherDropUp() {
  const { role, setRole } = useContext(BarContext);
  const [isOpen, setIsOpen] = useState(false);
  const currentRoleConfig = ROLES_CONFIG[role];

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
        <currentRoleConfig.icone className="w-5 h-5" />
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

// --- "Aplicativos" (Applets) ---

function MenuApplet() {
  const { menuItems } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {menuItems.map((item) => (
        <div key={item.id} className="flex justify-between items-center">
          <div>
            <span className="font-medium text-white">{item.name}</span>
            {item.stock < 10 && (
              <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                Estoque Baixo!
              </span>
            )}
          </div>
          <span className="text-gray-300">
            {item.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </div>
      ))}
    </div>
  );
}

function BillApplet() {
  const myBill = MOCK_DATA.tables.find((t) => t.id === 4);
  const total = myBill.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400">
        Sua Conta (Mesa 4)
      </h3>
      <div
        className="space-y-2 max-h-48 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        {myBill.items.map((item) => (
          <div key={item.id} className="flex justify-between items-center">
            <div>
              <span className="font-medium text-white">{item.name}</span>
              <span className="text-sm text-gray-400"> (x{item.qty})</span>
            </div>
            <span className="text-gray-300">
              {(item.price * item.qty).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
        <span className="text-xl font-bold text-white">Total</span>
        <span className="text-xl font-bold text-cyan-400">
          {total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </span>
      </div>
      <div className="flex gap-3 pt-2">
        <button className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500">
          Pagar Total
        </button>
        <button className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-slate-600">
          Dividir Conta
        </button>
      </div>
    </div>
  );
}

function SendDrinkApplet() {
  return (
    <div className="space-y-3 animate-fade-in">
      <label className="text-gray-300">Digite o número da mesa:</label>
      <input
        type="number"
        className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Ex: 5"
      />
      <button className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500">
        Escolher Drink
      </button>
    </div>
  );
}

function TableGridApplet({ onTableClick }) {
  const { tables } = useContext(BarContext);
  const getStatusColor = (status) => {
    switch (status) {
      case "livre":
        return "bg-green-500 hover:bg-green-400";
      case "ocupada":
        return "bg-blue-500 hover:bg-blue-400";
      case "pedindo":
        return "bg-yellow-500 hover:bg-yellow-400";
      case "pagando":
        return "bg-red-500 hover:bg-red-400";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="grid grid-cols-3 gap-3 animate-fade-in">
      {tables.map((table) => (
        <button
          key={table.id}
          onClick={() => onTableClick(table.id)}
          className={`p-4 rounded-lg text-white font-bold text-lg transition-colors ${getStatusColor(
            table.status
          )}`}
        >
          {table.id}
        </button>
      ))}
    </div>
  );
}

function WaiterCallApplet() {
  const { waiterCalls } = useContext(BarContext);
  return (
    <div className="space-y-3 animate-fade-in">
      {waiterCalls.length === 0 && (
        <p className="text-gray-400">Nenhum chamado no momento.</p>
      )}
      {waiterCalls.map((call) => (
        <div
          key={call.id}
          className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
        >
          <div>
            <span className="font-medium text-white">Mesa {call.table}</span>
            <span className="text-sm text-gray-400 ml-2">({call.time})</span>
          </div>
          <button className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-amber-400">
            Atender
          </button>
        </div>
      ))}
    </div>
  );
}

function GamificationApplet() {
  const { waiterPerformance, completeMission } = useContext(BarContext);
  const { xp, level, xpToNextLevel, dailyMissions } = waiterPerformance;
  const xpProgress = ((xp % xpToNextLevel) / xpToNextLevel) * 100;

  return (
    <div className="animate-fade-in text-white">
      <div className="bg-slate-800 rounded-lg p-4 mb-4 border border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-lg">Nível {level}</span>
          <span className="text-sm text-amber-400 font-medium">{xp} XP</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-amber-500 h-2.5 rounded-full"
            style={{ width: `${xpProgress}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-400 text-right mt-1">
          {xpToNextLevel - (xp % xpToNextLevel)} XP para o próximo nível
        </p>
      </div>

      <h3 className="text-lg font-semibold text-amber-400 mb-2">
        Missões Diárias
      </h3>
      <div className="space-y-3">
        {dailyMissions.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between p-3 rounded-lg ${
              task.completed
                ? "bg-green-800/50 border border-green-700"
                : "bg-slate-700"
            }`}
          >
            <div className="flex items-center">
              <div className="mr-3">
                {task.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500" />
                )}
              </div>
              <span
                className={`text-sm ${
                  task.completed ? "text-gray-400 line-through" : "text-white"
                }`}
              >
                {task.text}
              </span>
            </div>
            {!task.completed && (
              <button
                onClick={() => completeMission(task.id)}
                className="text-xs bg-amber-600 text-white px-2 py-1 rounded-full font-medium hover:bg-amber-500"
              >
                +{task.xp} XP
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function KitchenOrderApplet() {
  const { kitchenOrders, updateOrderStatus } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-72 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {kitchenOrders.map((order) => (
        <div key={order.id} className="bg-slate-700 p-3 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-white">Mesa {order.table}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs text-white ${
                order.status === "pendente" ? "bg-red-500" : "bg-yellow-500"
              }`}
            >
              {order.status}
            </span>
          </div>
          <div className="space-y-1 mb-3">
            {order.items.map((item, idx) => (
              <p key={idx} className="text-sm text-gray-300">
                <strong>{item.qty}x</strong> {item.name}
              </p>
            ))}
          </div>
          {order.status === "pendente" && (
            <button
              onClick={() => updateOrderStatus(order.id, "preparando")}
              className="w-full bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-yellow-500"
            >
              Iniciar Preparo
            </button>
          )}
          {order.status === "preparando" && (
            <button
              onClick={() => updateOrderStatus(order.id, "pronto")}
              className="w-full bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors hover:bg-green-500"
            >
              Marcar como Pronto
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function DashboardApplet() {
  const { tables, kitchenOrders, menuItems } = useContext(BarContext);

  const totalSales = tables.reduce((acc, table) => {
    return (
      acc +
      table.items.reduce((itemAcc, item) => itemAcc + item.price * item.qty, 0)
    );
  }, 0);

  const occupiedTables = tables.filter((t) => t.status !== "livre").length;
  const pendingOrders = kitchenOrders.filter(
    (o) => o.status === "pendente"
  ).length;

  const topItem = tables
    .flatMap((t) => t.items)
    .reduce((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + item.qty;
      return acc;
    }, {});
  const topSelling = Object.entries(topItem).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <KpiCard
          title="Faturamento Total"
          value={totalSales.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
          icon={DollarSign}
        />
        <KpiCard
          title="Mesas Ocupadas"
          value={`${occupiedTables} / ${tables.length}`}
          icon={Users}
        />
        <KpiCard
          title="Pedidos Pendentes"
          value={pendingOrders}
          icon={AlertCircle}
        />
        <KpiCard
          title="Item Mais Vendido"
          value={topSelling ? topSelling[0] : "N/A"}
          subValue={`${topSelling ? topSelling[1] : 0} un`}
          icon={Award}
        />
      </div>

      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        Estoque Baixo
      </h3>
      <div
        className="space-y-2 max-h-32 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        {menuItems
          .filter((item) => item.stock < 10)
          .map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-slate-700 p-2 rounded-lg"
            >
              <span className="text-sm text-white">{item.name}</span>
              <span className="text-sm font-bold text-red-400">
                {item.stock} un
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}

function KpiCard({ title, value, subValue, icon: Icon }) {
  return (
    <div className="bg-slate-700 p-3 rounded-lg">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-400">{title}</span>
        <Icon className="w-4 h-4 text-gray-500" />
      </div>
      <p className="text-xl font-bold text-white">{value}</p>
      {subValue && <p className="text-xs text-gray-400">{subValue}</p>}
    </div>
  );
}

function StockApplet({ category }) {
  const { menuItems } = useContext(BarContext);
  const items = category
    ? menuItems.filter((i) => i.category === category)
    : menuItems;

  const getStockColor = (stock) => {
    if (stock < 10) return "text-red-400";
    if (stock < 30) return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        {category === "cozinha" ? "Estoque da Cozinha" : "Estoque Geral"}
      </h3>
      {items.map((item) => (
        <div key={item.id} className="flex justify-between items-center">
          <span className="font-medium text-white">{item.name}</span>
          <span className={`font-bold ${getStockColor(item.stock)}`}>
            {item.stock} un
          </span>
        </div>
      ))}
    </div>
  );
}

function RatingApplet() {
  const [rating, setRating] = useState(0);
  return (
    <div className="space-y-3 animate-fade-in">
      <h3 className="text-lg font-semibold text-cyan-400 mb-2">
        Como foi sua experiência?
      </h3>
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} onClick={() => setRating(star)}>
            <Star
              className={`w-8 h-8 transition-colors ${
                rating >= star
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-600 hover:text-gray-500"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Deixe um comentário (opcional)..."
        rows="2"
      />
      <button className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500">
        Enviar Avaliação
      </button>
    </div>
  );
}

function WaiterPerformanceApplet() {
  const { waiterPerformance } = useContext(BarContext);
  const { level, xp } = waiterPerformance;
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 gap-4">
        <KpiCard title="Seu Nível" value={level} icon={Trophy} />
        <KpiCard title="Seu XP" value={xp} icon={Zap} />
        <KpiCard title="Ticket Médio" value="R$ 112,80" icon={DollarSign} />
        <KpiCard
          title="Avaliação Média"
          value="4.8"
          subValue="(12 avaliações)"
          icon={Star}
        />
      </div>
    </div>
  );
}

function KitchenTimersApplet() {
  const { kitchenTimers } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {kitchenTimers.map((item) => (
        <div
          key={item.orderId}
          className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
        >
          <span className="text-sm text-white">{item.item}</span>
          <span className="text-lg font-bold text-amber-400">{item.time}</span>
        </div>
      ))}
    </div>
  );
}

function TeamPerformanceApplet() {
  const { teamPerformance } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {teamPerformance
        .sort((a, b) => b.sales - a.sales)
        .map((membro) => (
          <div
            key={membro.id}
            className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{membro.avatar}</span>
              <div>
                <p className="font-medium text-white">{membro.nome}</p>
                <p className="text-sm text-gray-400">
                  <Star className="w-3 h-3 inline -mt-1 mr-1 text-yellow-400 fill-yellow-400" />{" "}
                  {membro.rating}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-400">
                {membro.sales.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
            </div>
          </div>
        ))}
    </div>
  );
}

function ReportsApplet() {
  const { reports } = useContext(BarContext);
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {reports.map((report) => (
        <button
          key={report.id}
          className="w-full text-left flex items-center justify-between p-3 bg-slate-700 rounded-lg transition-colors hover:bg-slate-600"
        >
          <div>
            <p className="font-medium text-white">{report.name}</p>
            <p className="text-sm text-gray-400">{report.date}</p>
          </div>
          <Download className="w-5 h-5 text-cyan-400" />
        </button>
      ))}
    </div>
  );
}

function GoalsApplet() {
  const { goals } = useContext(BarContext);

  const getGoalColor = (current, target) => {
    const progress = target > current ? current / target : target / current;
    if (progress >= 0.9) return "text-green-400";
    if (progress >= 0.7) return "text-yellow-400";
    return "text-red-400";
  };

  const getIcon = (current, target) => {
    if (current === target)
      return <CheckCircle className="w-4 h-4 text-green-400" />;
    return current > target ? (
      <TrendingDown className="w-4 h-4 text-red-400" />
    ) : (
      <TrendingUp className="w-4 h-4 text-green-400" />
    );
  };

  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {goals.map((goal) => (
        <div key={goal.id} className="p-3 bg-slate-700 rounded-lg">
          <p className="text-sm text-white mb-2">{goal.text}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span
                className={`text-xl font-bold ${getGoalColor(
                  goal.current,
                  goal.target
                )}`}
              >
                {goal.unit === "BRL"
                  ? goal.current.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                  : goal.current}
              </span>
              <span className="text-xs text-gray-400">
                /{" "}
                {goal.unit === "BRL"
                  ? goal.target.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                  : goal.target}
              </span>
            </div>
            {getIcon(goal.current, goal.target)}
          </div>
        </div>
      ))}
    </div>
  );
}

// --- Modais do App ---
function AppModals() {
  const { modal, setModal } = useContext(BarContext);

  const renderModal = () => {
    if (!modal) return null;
    switch (modal.type) {
      case "table":
        return (
          <TableModal tableId={modal.tableId} onClose={() => setModal(null)} />
        );
      default:
        return null;
    }
  };

  if (!modal) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 flex items-center justify-center p-4">
      {renderModal()}
    </div>
  );
}

function TableModal({ tableId, onClose }) {
  const { tables, updateTableStatus } = useContext(BarContext);
  const table = tables.find((t) => t.id === tableId);
  if (!table) return null;

  const total = table.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const isOccupied = table.status !== "livre";

  return (
    <div className="bg-slate-800 rounded-2xl w-full max-w-md p-6 shadow-xl border border-slate-700 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Mesa {table.id}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="mb-4">
        <span className="text-sm text-gray-400">Status</span>
        <select
          value={table.status}
          onChange={(e) => updateTableStatus(table.id, e.target.value)}
          className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white font-medium mt-1 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="livre">Livre</option>
          <option value="ocupada">Ocupada</option>
          <option value="pedindo">Pedindo</option>
          <option value="pagando">Pagando</option>
        </select>
      </div>

      {isOccupied && (
        <>
          <h3 className="text-lg font-semibold text-cyan-400 mb-2">
            Conta da Mesa
          </h3>
          <div
            className="space-y-2 max-h-48 overflow-y-auto mb-3"
            style={{ scrollbarWidth: "thin" }}
          >
            {table.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div>
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="text-sm text-gray-400"> (x{item.qty})</span>
                </div>
                <span className="text-gray-300">
                  {(item.price * item.qty).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </div>
            ))}
            {table.items.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Nenhum item lançado.
              </p>
            )}
          </div>
          <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
            <span className="text-xl font-bold text-white">Total</span>
            <span className="text-xl font-bold text-cyan-400">
              {total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>
        </>
      )}

      <div className="mt-6 flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition-colors hover:bg-slate-600"
        >
          Fechar
        </button>
        <button className="flex-1 bg-cyan-600 text-white px-4 py-3 rounded-lg font-medium transition-colors hover:bg-cyan-500">
          {isOccupied ? "Adicionar Item" : "Ocupar Mesa"}
        </button>
      </div>
    </div>
  );
}
