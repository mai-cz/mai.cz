import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const GuidesPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Návody a Tutoriály</h2>
        <p className="text-gray-600">Naučte se využívat maximum z AI agentů</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🚀 Začínáme</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li><Link to="/navody/prvni-agent" className="text-blue-600 hover:underline">Jak vytvořit prvního agenta</Link></li>
              <li><Link to="/navody/data-upload" className="text-blue-600 hover:underline">Nahrání a správa dat</Link></li>
              <li><Link to="/navody/automation" className="text-blue-600 hover:underline">Základy automatizace</Link></li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🔧 Pokročilé</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li><Link to="/navody/custom-agents" className="text-blue-600 hover:underline">Vlastní agenti</Link></li>
              <li><Link to="/navody/integrace" className="text-blue-600 hover:underline">Integrace s nástroji</Link></li>
              <li><Link to="/navody/analytics" className="text-blue-600 hover:underline">Analýzy a metriky</Link></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GuidesPage; 