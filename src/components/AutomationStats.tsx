import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Users, TrendingUp, BarChart3, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface StatsData {
  totalAnalyses: number;
  averageRisk: number;
  todayAnalyses: number;
  highRiskCount: number;
}

const AutomationStats = () => {
  const [stats, setStats] = useState<StatsData>({
    totalAnalyses: 0,
    averageRisk: 0,
    todayAnalyses: 0,
    highRiskCount: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Načtení všech analýz
        const { data, error } = await supabase
          .from('automation_analysis')
          .select('risk_score, created_at');

        if (error) {
          console.error('Error fetching stats:', error);
          return;
        }

        if (data && data.length > 0) {
          // Celkový počet analýz
          const totalAnalyses = data.length;

          // Průměrné riziko
          const averageRisk = Math.round(
            data.reduce((sum, item) => sum + item.risk_score, 0) / totalAnalyses
          );

          // Počet analýz dnes
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const todayAnalyses = data.filter(item => 
            new Date(item.created_at) >= today
          ).length;

          // Počet vysokých rizik (>70%)
          const highRiskCount = data.filter(item => item.risk_score > 70).length;

          setStats({
            totalAnalyses,
            averageRisk,
            todayAnalyses,
            highRiskCount
          });
        }
      } catch (error) {
        console.error('Error fetching automation stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[...Array(4)].map((_, index) => (
          <Card key={index} className="border border-gray-100 bg-white shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="w-6 h-6 bg-gray-200 rounded-full mx-auto mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded mb-1 animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statItems = [
    {
      icon: Users,
      title: "Provedených analýz",
      value: stats.totalAnalyses.toLocaleString(),
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      delay: 0
    },
    {
      icon: TrendingUp,
      title: "Průměrné riziko",
      value: `${stats.averageRisk}%`,
      color: stats.averageRisk > 70 ? "text-red-600" : stats.averageRisk > 40 ? "text-orange-600" : "text-green-600",
      bgColor: stats.averageRisk > 70 ? "bg-red-50" : stats.averageRisk > 40 ? "bg-orange-50" : "bg-green-50",
      delay: 0.1
    },
    {
      icon: Clock,
      title: "Analýz dnes",
      value: stats.todayAnalyses.toLocaleString(),
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      delay: 0.2
    },
    {
      icon: BarChart3,
      title: "Vysoké riziko",
      value: stats.highRiskCount.toLocaleString(),
      color: "text-red-600",
      bgColor: "bg-red-50",
      delay: 0.3
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {statItems.map((item, index) => (
        <motion.div
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: item.delay }}
        >
          <Card className="border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-4 text-center">
              <div className={`w-8 h-8 mx-auto mb-2 ${item.bgColor} rounded-full flex items-center justify-center`}>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
              <div className="text-xs text-gray-600 mb-1 font-medium">
                {item.title}
              </div>
              <div className={`text-lg font-bold ${item.color}`}>
                {item.value}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default AutomationStats; 