import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Square, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  PlayCircle,
  Shield,
  Database,
  Zap,
  BookOpen,
  Users
} from "lucide-react";
import { browserTestRunner, TestType, availableTests, TestConfiguration, TestResult, TestSuite } from "@/utils/browserTestRunner";

const TestManagement = () => {
  const { toast } = useToast();
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [results, setResults] = useState<Map<string, TestSuite>>(new Map());
  const [selectedTestType, setSelectedTestType] = useState<TestType>('all');

  useEffect(() => {
    // Načtení existujících výsledků
    setResults(browserTestRunner.getResults());
  }, []);

  const handleRunTest = async (testType: TestType) => {
    setIsRunning(true);
    setCurrentTest(availableTests[testType].name);
    setProgress(0);
    setProgressMessage('Inicializuji test...');

    try {
      const result = await browserTestRunner.runTest(testType, (progress, message) => {
        setProgress(progress);
        setProgressMessage(message);
      });

      setResults(new Map(browserTestRunner.getResults()));
      
      const passedTests = result.passedTests;
      const totalTests = result.totalTests;
      
      if (passedTests === totalTests) {
        toast({
          title: "✅ Testy úspěšné",
          description: `Všechny testy (${totalTests}/${totalTests}) prošły úspěšně`,
        });
      } else {
        toast({
          title: "⚠️ Některé testy selhaly",
          description: `${passedTests}/${totalTests} testů prošlo úspěšně`,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "❌ Chyba při spouštění testů",
        description: error instanceof Error ? error.message : "Neznámá chyba",
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
      setCurrentTest('');
      setProgress(0);
      setProgressMessage('');
    }
  };

  const handleStopTest = () => {
    // V produkční verzi by zde bylo zastavení běžících testů
    setIsRunning(false);
    setCurrentTest('');
    setProgress(0);
    setProgressMessage('');
    toast({
      title: "Testy zastaveny",
      description: "Běžící testy byly zastaveny",
    });
  };

  const clearResults = () => {
    browserTestRunner.clearResults();
    setResults(new Map());
    toast({
      title: "Výsledky vymazány",
      description: "Všechny výsledky testů byly vymazány",
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Zabezpečení':
        return <Shield className="h-4 w-4" />;
      case 'Databáze':
      case 'Infrastruktura':
        return <Database className="h-4 w-4" />;
      case 'Funkčnost':
        return <Zap className="h-4 w-4" />;
      case 'Kompletní':
        return <PlayCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: 'passed' | 'failed' | 'skipped') => {
    switch (status) {
      case 'passed':
        return <Badge className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800">✅ Prošel</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800">❌ Selhal</Badge>;
      case 'skipped':
        return <Badge className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800">⏭️ Přeskočen</Badge>;
    }
  };

  const getOverallStatus = () => {
    if (results.size === 0) return null;
    
    let totalTests = 0;
    let passedTests = 0;
    let failedTests = 0;

    results.forEach(suite => {
      totalTests += suite.totalTests;
      passedTests += suite.passedTests;
      failedTests += suite.failedTests;
    });

    const successRate = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0;

    return {
      totalTests,
      passedTests,
      failedTests,
      successRate
    };
  };

  const overallStatus = getOverallStatus();

  return (
    <div className="space-y-6">
      {/* Header s přehledem */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Test Management</h2>
          <p className="text-muted-foreground">Správa a spouštění unit testů aplikace</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={clearResults}
            disabled={isRunning}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Vymazat výsledky
          </Button>
        </div>
      </div>

      {/* Celkové statistiky */}
      {overallStatus && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Celkové statistiky
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{overallStatus.totalTests}</div>
                <div className="text-sm text-muted-foreground">Celkem testů</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{overallStatus.passedTests}</div>
                <div className="text-sm text-muted-foreground">Úspěšných</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{overallStatus.failedTests}</div>
                <div className="text-sm text-muted-foreground">Neúspěšných</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{overallStatus.successRate}%</div>
                <div className="text-sm text-muted-foreground">Úspěšnost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress při běžícím testu */}
      {isRunning && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertDescription>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span>Spouštím: {currentTest}</span>
                <Button 
                  size="sm" 
                  variant="destructive" 
                  onClick={handleStopTest}
                >
                  <Square className="h-4 w-4 mr-1" />
                  Zastavit
                </Button>
              </div>
              <Progress value={progress} />
              <div className="text-sm text-muted-foreground">{progressMessage}</div>
            </div>
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="tests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tests">Dostupné testy</TabsTrigger>
          <TabsTrigger value="results">Výsledky testů</TabsTrigger>
        </TabsList>

        <TabsContent value="tests" className="space-y-4">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Rychlé akce</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <Button 
                  onClick={() => handleRunTest('all')}
                  disabled={isRunning}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <PlayCircle className="h-4 w-4 mr-2" />
                  Spustit všechny testy
                </Button>
                <Button 
                  onClick={() => handleRunTest('auth')}
                  disabled={isRunning}
                  variant="outline"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Kritické testy
                </Button>
                <Button 
                  onClick={() => handleRunTest('supabase-connection')}
                  disabled={isRunning}
                  variant="outline"
                >
                  <Database className="h-4 w-4 mr-2" />
                  Rychlý test
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Seznam dostupných testů */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(availableTests).map(([key, config]) => {
              const testType = key as TestType;
              const result = results.get(testType);
              
              return (
                <Card key={testType} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(config.category)}
                        <CardTitle className="text-lg">{config.name}</CardTitle>
                      </div>
                      {config.critical && (
                        <Badge variant="destructive" className="text-xs">
                          Kritický
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{config.description}</p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Kategorie: {config.category}</span>
                      <span>~{Math.round(config.estimatedDuration / 1000)}s</span>
                    </div>

                    {result && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Výsledek:</span>
                          <div className="flex gap-1">
                            <Badge variant="outline">{result.passedTests}/{result.totalTests}</Badge>
                            {result.failedTests > 0 && (
                              <Badge variant="destructive">{result.failedTests} chyb</Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Dokončeno za {result.duration}ms
                        </div>
                      </div>
                    )}

                    <Button 
                      onClick={() => handleRunTest(testType)}
                      disabled={isRunning}
                      className="w-full"
                      variant={result?.failedTests && result.failedTests > 0 ? "destructive" : "default"}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {result ? 'Spustit znovu' : 'Spustit test'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          {results.size === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Žádné výsledky</h3>
                <p className="text-muted-foreground">
                  Spusťte nějaké testy pro zobrazení výsledků
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {Array.from(results.entries()).map(([testType, suite]) => (
                <Card key={testType}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        {getCategoryIcon(availableTests[testType as TestType]?.category || '')}
                        {suite.name}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">
                          {suite.passedTests}/{suite.totalTests} testů
                        </Badge>
                        <Badge variant={suite.failedTests > 0 ? "destructive" : "default"}>
                          {Math.round((suite.passedTests / suite.totalTests) * 100)}% úspěšnost
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Celkem:</span>
                          <span className="ml-2 font-medium">{suite.totalTests}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Úspěšné:</span>
                          <span className="ml-2 font-medium text-green-600">{suite.passedTests}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Doba:</span>
                          <span className="ml-2 font-medium">{suite.duration}ms</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {suite.tests.map((test, index) => (
                          <div key={index} className="flex items-center justify-between p-2 border rounded">
                            <div className="flex items-center gap-2">
                              {test.status === 'passed' ? (
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                              ) : test.status === 'failed' ? (
                                <XCircle className="h-4 w-4 text-red-600" />
                              ) : (
                                <Clock className="h-4 w-4 text-yellow-600" />
                              )}
                              <span className="text-sm font-medium">{test.testName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {getStatusBadge(test.status)}
                              <span className="text-xs text-muted-foreground">{test.duration}ms</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {suite.failedTests > 0 && (
                        <Alert variant="destructive">
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription>
                            <strong>Chyby v testech:</strong>
                            <ul className="mt-2 space-y-1">
                              {suite.tests
                                .filter(test => test.status === 'failed')
                                .map((test, index) => (
                                  <li key={index} className="text-sm">
                                    • {test.testName}: {test.error}
                                  </li>
                                ))}
                            </ul>
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TestManagement; 