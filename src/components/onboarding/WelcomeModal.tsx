import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { 
  X, 
  Play, 
  Sparkles,
  Heart,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import { commonThemeClasses } from "@/lib/theme-colors";

interface WelcomeModalProps {
  user: any;
  onClose: () => void;
}

export const WelcomeModal = ({ user, onClose }: WelcomeModalProps) => {
  const [showVideo, setShowVideo] = useState(false);

  const handleSkip = () => {
    onClose();
  };

  const handleWatchVideo = () => {
    setShowVideo(true);
  };

  if (showVideo) {
    return (
      <div className={cn(
        "fixed inset-0 backdrop-blur-xl z-50 flex items-center justify-center p-6",
        "bg-black/40"
      )}>
        <Card className={cn(
          "w-full max-w-4xl h-[85vh] flex flex-col shadow-2xl overflow-hidden",
          "bg-white/98 dark:bg-gray-900/98 backdrop-blur-2xl",
          "border-0 rounded-3xl"
        )}>
          {/* Header with enhanced design */}
          <CardHeader className={cn(
            "flex-shrink-0 pb-4 border-b border-gray-200/50 dark:border-gray-700/50",
            "bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm"
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Heart className="h-6 w-6 text-white drop-shadow-lg" />
                </div>
                <CardTitle className="text-2xl text-gray-900 dark:text-white font-bold tracking-tight">
                  Vítejte v Mai.cz! 
                </CardTitle>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-10 w-10 p-0 rounded-full bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white shadow-lg backdrop-blur-sm"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          
          {/* Video content with enhanced styling */}
          <CardContent className={cn(
            "flex-1 p-8",
            "bg-white/95 dark:bg-gray-900/95"
          )}>
            <div className={cn(
              "w-full h-full rounded-3xl overflow-hidden flex items-center justify-center",
              "bg-gradient-to-br from-gray-900 to-black shadow-2xl shadow-black/25"
            )}>
              <iframe
                src="https://www.youtube.com/embed/2ip9dLu3W44?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3"
                title="Mai.cz - Jak začít s AI platformou"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </CardContent>
          
          {/* Footer with enhanced design */}
          <CardFooter className={cn(
            "flex-shrink-0 pt-4 pb-8",
            "bg-white/95 dark:bg-gray-900/95"
          )}>
            <div className="w-full flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-base font-medium">Váš průvodce platformou Mai.cz</span>
              </div>
              <Button 
                onClick={onClose}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-4 rounded-2xl font-semibold shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 transform hover:scale-[1.02]"
              >
                <Sparkles className="h-5 w-5 mr-3" />
                Začít používat platformu
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn(
      "fixed inset-0 backdrop-blur-xl z-50 flex items-center justify-center p-6",
      "bg-black/40"
    )}>
      <Card className={cn(
        "w-full max-w-4xl h-[85vh] flex flex-col shadow-2xl overflow-hidden",
        "bg-white/98 dark:bg-gray-900/98 backdrop-blur-2xl",
        "border-0 rounded-3xl"
      )}>
        {/* Header with enhanced design - identical to video modal */}
        <CardHeader className={cn(
          "flex-shrink-0 pb-4 border-b border-gray-200/50 dark:border-gray-700/50",
          "bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm"
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Heart className="h-6 w-6 text-white drop-shadow-lg" />
              </div>
              <CardTitle className="text-2xl text-gray-900 dark:text-white font-bold tracking-tight">
                Vítejte v Mai.cz! 
              </CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSkip}
              className="h-10 w-10 p-0 rounded-full bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white shadow-lg backdrop-blur-sm"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        
        {/* Video content with enhanced styling - identical to video modal */}
        <CardContent className={cn(
          "flex-1 p-8",
          "bg-white/95 dark:bg-gray-900/95"
        )}>
          <div className={cn(
            "w-full h-full rounded-3xl overflow-hidden flex items-center justify-center",
            "bg-gradient-to-br from-gray-900 to-black shadow-2xl shadow-black/25"
          )}>
            <div 
              className="w-full h-full relative cursor-pointer group"
              onClick={handleWatchVideo}
            >
              {/* Custom welcome preview */}
              <img 
                src="/welcome-preview.png"
                alt="Mai.cz - Jak začít s AI platformou"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              
              {/* Enhanced overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-black/20 transition-all duration-300" />
              
              {/* Play button - enhanced YouTube style */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-16 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:scale-110 shadow-2xl shadow-red-600/50 backdrop-blur-sm">
                  <Play className="h-7 w-7 text-white ml-1 drop-shadow-lg" fill="currentColor" />
                </div>
              </div>
              
              {/* Enhanced video duration badge */}
              <div className="absolute bottom-4 right-4 bg-black/90 text-white text-sm px-3 py-1.5 rounded-lg font-medium backdrop-blur-sm">
                1:00
              </div>
            </div>
          </div>
        </CardContent>
        
        {/* Footer with enhanced design - identical to video modal */}
        <CardFooter className={cn(
          "flex-shrink-0 pt-4 pb-8",
          "bg-white/95 dark:bg-gray-900/95"
        )}>
          <div className="w-full flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-base font-medium">Váš průvodce platformou Mai.cz</span>
            </div>
            <Button 
              onClick={handleSkip}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-4 rounded-2xl font-semibold shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <Sparkles className="h-5 w-5 mr-3" />
              Začít používat platformu
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};