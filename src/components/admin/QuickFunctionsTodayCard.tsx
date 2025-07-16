import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, TrendingUp, TrendingDown, Database } from 'lucide-react';
import { useAdminStats } from '@/hooks/useAdminStats';

interface QuickFunctionStats {
  total_today: number;
  by_type: Array<{
    type: string;
    count: number;
    label: string;
  }>;
  trend_7_days: Array<{
    date: string;
    count: number;
  }>;
}

interface Props {
  stats: QuickFunctionStats;
  isLoading: boolean;
}

export function QuickFunctionsTodayCard({ stats, isLoading }: Props) {

  const getTypeEmoji = (type: string) => {
    const emojiMap: Record<string, string> = {
      'facebook': '📘',
      'instagram': '📷',
      'linkedin-post': '💼', 
      'email': '📧',
      'blog': '📝',
      'newsletter': '📨',
      'sms-message': '💬',
      'twitter': '🐦',
      'youtube': '📺',
      'tiktok': '🎵'
    };
    return emojiMap[type] || '⚡';
  };

  const getTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      'facebook': 'bg-blue-100 text-blue-800',
      'instagram': 'bg-pink-100 text-pink-800',
      'linkedin-post': 'bg-blue-100 text-blue-800',
      'email': 'bg-green-100 text-green-800',
      'blog': 'bg-purple-100 text-purple-800',
      'newsletter': 'bg-orange-100 text-orange-800',
      'sms-message': 'bg-yellow-100 text-yellow-800',
      'twitter': 'bg-sky-100 text-sky-800',
      'youtube': 'bg-red-100 text-red-800',
      'tiktok': 'bg-gray-100 text-gray-800'
    };
    return colorMap[type] || 'bg-gray-100 text-gray-800';
  };

     const calculateTrend = () => {
     if (!stats.trend_7_days || stats.trend_7_days.length < 2) {
       return { percentage: 0, isPositive: false };
     }

     const today = stats.total_today;
     const yesterday = stats.trend_7_days[stats.trend_7_days.length - 2]?.count || 0;
    
    if (yesterday === 0) {
      return { percentage: today > 0 ? 100 : 0, isPositive: today > 0 };
    }

    const percentage = Math.round(((today - yesterday) / yesterday) * 100);
    return { percentage: Math.abs(percentage), isPositive: percentage >= 0 };
  };

  const trend = calculateTrend();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5" />
          Rychlé funkce dnes
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-6 h-6 border-2 border-border border-t-blue-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Celkové číslo */}
                         <div className="text-center">
               <div className="text-3xl font-bold text-foreground">
                 {stats.total_today}
               </div>
               <div className="flex items-center justify-center gap-1 text-sm">
                 {trend.isPositive ? (
                   <TrendingUp className="h-4 w-4 text-green-500" />
                 ) : (
                   <TrendingDown className="h-4 w-4 text-red-500" />
                 )}
                 <span className={trend.isPositive ? 'text-green-600' : 'text-red-600'}>
                   {trend.percentage}% oproti včera
                 </span>
               </div>
             </div>

             {/* Breakdown podle typu */}
             {stats.by_type.length > 0 ? (
               <div className="space-y-2">
                 <h4 className="text-sm font-medium text-foreground">Podle typu:</h4>
                 <div className="space-y-2">
                   {stats.by_type.slice(0, 5).map((typeData) => (
                     <div key={typeData.type} className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                         <span className="text-sm">{getTypeEmoji(typeData.type)}</span>
                         <Badge className={getTypeColor(typeData.type)} variant="outline">
                           {typeData.label}
                         </Badge>
                       </div>
                       <span className="font-medium text-sm">{typeData.count}</span>
                     </div>
                   ))}
                   {stats.by_type.length > 5 && (
                     <div className="text-xs text-gray-500 text-center pt-1">
                       +{stats.by_type.length - 5} dalších typů
                     </div>
                   )}
                 </div>
               </div>
             ) : stats.total_today === 0 ? (
               <div className="text-center py-4">
                 <Database className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                 <p className="text-gray-500 text-sm">Zatím žádné funkce dnes</p>
               </div>
             ) : null}

             {/* 7denní trend */}
             {stats.trend_7_days.length > 0 && (
               <div className="space-y-2">
                 <h4 className="text-sm font-medium text-foreground">Trend (7 dní):</h4>
                 <div className="flex items-end gap-1 h-16">
                   {stats.trend_7_days.map((day, index) => (
                     <div
                       key={day.date}
                       className="flex-1 bg-blue-100 rounded-t"
                       style={{
                         height: `${Math.max(8, (day.count / Math.max(...stats.trend_7_days.map(d => d.count))) * 100)}%`
                       }}
                       title={`${day.date}: ${day.count} funkcí`}
                     />
                   ))}
                 </div>
                 <div className="flex justify-between text-xs text-gray-500">
                   <span>-6 dní</span>
                   <span>dnes</span>
                 </div>
               </div>
             )}
          </div>
        )}
      </CardContent>
    </Card>
  );
} 