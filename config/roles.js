import {
  User,
  Layout,
  ShoppingCart,
  Bell,
  Award,
  Star,
  Coffee,
  Grid,
  Clock,
  Trophy,
  TrendingUp,
  ChefHat,
  ListOrdered,
  Calendar,
  Package,
  Shield,
  BarChart2,
  Users,
  Target,
  Download,
} from "lucide-react";

// --- Configuração Central de Roles (Perfis) ---
export const ROLES_CONFIG = {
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
export const WELCOME_MESSAGE = {
  id: "ai-welcome",
  role: "ai",
  content: "Olá! Eu sou a IA do BarOS. Como posso ajudar?",
  applet: null,
};



