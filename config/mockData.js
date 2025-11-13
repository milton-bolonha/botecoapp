export const MOCK_DATA = {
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



