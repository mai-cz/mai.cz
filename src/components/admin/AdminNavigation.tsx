import React from "react";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  Users, 
  Newspaper, 
  Bot, 
  BookOpen, 
  MessagesSquare, 
  MessageSquare,
  Calculator, 
  TestTube, 
  Zap, 
  Bell, 
  Shield, 
  Settings,
  Calendar,
  Mail,
  Coins
} from "lucide-react";

export type AdminTab = 
  | 'overview' 
  | 'users' 
  | 'messages'
  | 'quick-functions' 
  | 'agents' 
  | 'community' 
  | 'notifications' 
  | 'roadmap'
  | 'error-logs' 
  | 'news' 
  | 'academy' 
  | 'automation' 
  | 'tests' 
  | 'chatbot' 
  | 'dev-tools'
  | 'email-subscriptions'
  | 'credits';

interface AdminNavigationProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
}

interface NavButton {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navigationButtons: NavButton[] = [
  { id: 'overview', label: 'Přehled', icon: BarChart3 },
  { id: 'users', label: 'Uživatelé', icon: Users },
  { id: 'credits', label: 'Kredity', icon: Coins },
  { id: 'messages', label: 'Zprávy', icon: MessageSquare },
  { id: 'email-subscriptions', label: 'Email Subscriptions', icon: Mail },
  { id: 'quick-functions', label: 'Rychlé funkce', icon: Zap },
  { id: 'agents', label: 'AI Agenti', icon: Bot },
  { id: 'community', label: 'Komunita', icon: MessagesSquare },
  { id: 'notifications', label: 'Notifikace', icon: Bell },
  { id: 'roadmap', label: 'Roadmap', icon: Calendar },
  { id: 'error-logs', label: 'Error logy', icon: Shield },
  { id: 'news', label: 'Novinky', icon: Newspaper },
  { id: 'academy', label: 'Akademie', icon: BookOpen },
  { id: 'automation', label: 'Kalkulačka', icon: Calculator },
  { id: 'tests', label: 'Testy', icon: TestTube },
  { id: 'chatbot', label: 'Chatbot', icon: Settings },
  { id: 'dev-tools', label: 'Dev Tools', icon: Settings },
];

export const AdminNavigation: React.FC<AdminNavigationProps> = ({ 
  activeTab, 
  onTabChange 
}) => {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-4 justify-center">
        {navigationButtons.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant={activeTab === id ? 'default' : 'outline'}
            onClick={() => onTabChange(id)}
          >
            <Icon className="w-4 h-4 mr-2" />
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}; 