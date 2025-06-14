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
  Brain, 
  TestTube, 
  Zap, 
  Bell, 
  Shield, 
  Settings,
  Calendar
} from "lucide-react";

export type AdminTab = 
  | 'overview' 
  | 'users' 
  | 'news' 
  | 'agents' 
  | 'academy' 
  | 'community' 
  | 'messages'
  | 'automation' 
  | 'tests' 
  | 'quick-functions' 
  | 'chatbot' 
  | 'notifications' 
  | 'error-logs' 
  | 'roadmap'
  | 'dev-tools';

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
  { id: 'messages', label: 'Zprávy', icon: MessageSquare },
  { id: 'news', label: 'Novinky', icon: Newspaper },
  { id: 'agents', label: 'AI Agenti', icon: Bot },
  { id: 'academy', label: 'Akademie', icon: BookOpen },
  { id: 'community', label: 'Komunita', icon: MessagesSquare },
  { id: 'automation', label: 'Automatizace', icon: Brain },
  { id: 'tests', label: 'Testy', icon: TestTube },
  { id: 'quick-functions', label: 'Rychlé funkce', icon: Zap },
  { id: 'chatbot', label: 'Chatbot', icon: Brain },
  { id: 'notifications', label: 'Notifikace', icon: Bell },
  { id: 'error-logs', label: 'Error Logy', icon: Shield },
  { id: 'roadmap', label: 'Roadmap', icon: Calendar },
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