import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const CreateAgentPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Vytvořit AI Agenta</h2>
        <p className="text-gray-600">Sestavte si vlastního AI agenta na míru vašim potřebám</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                💼
              </div>
              E-commerce Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Automatizuje správu produktů, objednávek a zákaznického servisu
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                📱
              </div>
              Marketing Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytváří obsah, spravuje kampaně a analyzuje výkonnost
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                📰
              </div>
              AI Novinář
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytváří novinky, články a reportáže na základě vašich zdrojů
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                🔧
              </div>
              Custom Agent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vytvořte agenta přesně podle vašich specifických požadavků
            </p>
            <Button className="w-full">Vytvořit</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateAgentPage; 