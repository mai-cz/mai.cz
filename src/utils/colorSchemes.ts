
export const getBorderColorClass = (color: string): string => {
  switch (color) {
    case "primary":
      return "border-agent-purple/20";
    case "secondary":
      return "border-agent-blue/20";
    case "neutral":
      return "border-gray-200";
    default:
      return "border-gray-200";
  }
};

export const getBackgroundGradient = (color: string): string => {
  switch (color) {
    case "primary":
      return "from-agent-purple/10 to-agent-purple/5";
    case "secondary":
      return "from-agent-blue/10 to-agent-blue/5";
    case "neutral":
      return "from-gray-100 to-gray-50";
    default:
      return "from-gray-100 to-gray-50";
  }
};

export const getButtonColorClass = (color: string): string => {
  switch (color) {
    case "primary":
      return "bg-gradient-to-r from-agent-purple to-agent-purple/90 hover:opacity-90";
    case "secondary":
      return "bg-gradient-to-r from-agent-blue to-agent-blue/90 hover:opacity-90";
    case "neutral":
      return "bg-gradient-to-r from-gray-800 to-gray-700 hover:opacity-90";
    default:
      return "bg-gradient-to-r from-gray-800 to-gray-700 hover:opacity-90";
  }
};

export const getIconColorClass = (color: string): string => {
  switch (color) {
    case "primary":
      return "text-agent-purple";
    case "secondary":
      return "text-agent-blue";
    case "neutral":
      return "text-gray-600";
    default:
      return "text-gray-600";
  }
};
