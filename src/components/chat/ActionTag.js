"use client";
import { 
  Layout, ShoppingCart, Bell, Award, Star, Grid, Clock, Trophy, 
  TrendingUp, ListOrdered, Calendar, Package, BarChart2, Users, 
  Target, Download, Music, Heart, MessageSquare, Mic 
} from "lucide-react";

const iconMap = {
  Layout,
  ShoppingCart,
  Bell,
  Award,
  Star,
  Grid,
  Clock,
  Trophy,
  TrendingUp,
  ListOrdered,
  Calendar,
  Package,
  BarChart2,
  Users,
  Target,
  Download,
  Music,
  Heart,
  MessageSquare,
  Mic,
};

export function ActionTag({ tag, onClick }) {
  const Icon = iconMap[tag.icon] || null;
  
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 flex items-center gap-2 bg-slate-800 text-gray-300 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors hover:bg-slate-700 hover:text-white"
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{tag.nome}</span>
    </button>
  );
}
