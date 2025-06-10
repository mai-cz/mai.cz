// Test Runner pro spouštění unit testů v prohlížeči
import { TestResult, TestSuite, createTestSuite, addTestResult } from '@/test/utils/testUtils';
import { testSupabaseConnection, testCourseOperations, checkRLSPolicies } from '@/utils/testCRUD';
import { supabase } from '@/integrations/supabase/client';

export type TestType = 
  | 'auth' 
  | 'user-roles' 
  | 'supabase-connection' 
  | 'database-operations' 
  | 'rls-policies'
  | 'academy-data'
  | 'community-features'
  | 'all';

export interface TestConfiguration {
  name: string;
  description: string;
  category: string;
  critical: boolean;
  estimatedDuration: number;
}

export const availableTests: Record<TestType, TestConfiguration> = {
  'auth': {
    name: 'Autentifikace',
    description: 'Testuje přihlašování, registraci a odhlašování uživatelů',
    category: 'Zabezpečení',
    critical: true,
    estimatedDuration: 2000
  },
  'user-roles': {
    name: 'Uživatelské role',
    description: 'Testuje správu rolí (admin/user) a oprávnění',
    category: 'Zabezpečení',
    critical: true,
    estimatedDuration: 1500
  },
  'supabase-connection': {
    name: 'Připojení k databázi',
    description: 'Testuje připojení k Supabase databázi',
    category: 'Infrastruktura',
    critical: true,
    estimatedDuration: 1000
  },
  'database-operations': {
    name: 'Databázové operace',
    description: 'Testuje CRUD operace s databází',
    category: 'Databáze',
    critical: true,
    estimatedDuration: 3000
  },
  'rls-policies': {
    name: 'RLS Policies',
    description: 'Testuje Row Level Security pravidla',
    category: 'Zabezpečení',
    critical: true,
    estimatedDuration: 2000
  },
  'academy-data': {
    name: 'Akademie',
    description: 'Testuje funkčnost kurzů a akademie',
    category: 'Funkčnost',
    critical: false,
    estimatedDuration: 2500
  },
  'community-features': {
    name: 'Komunita',
    description: 'Testuje komunitní funkce a diskuze',
    category: 'Funkčnost',
    critical: false,
    estimatedDuration: 2000
  },
  'all': {
    name: 'Všechny testy',
    description: 'Spustí všechny dostupné testy',
    category: 'Kompletní',
    critical: true,
    estimatedDuration: 14000
  }
};

export class TestRunner {
  private results: Map<string, TestSuite> = new Map();
  private isRunning = false;

  async runTest(testType: TestType, onProgress?: (progress: number, message: string) => void): Promise<TestSuite> {
    this.isRunning = true;
    const suite = createTestSuite(availableTests[testType].name);
    const startTime = Date.now();

    try {
      if (testType === 'all') {
        return await this.runAllTests(onProgress);
      }

      onProgress?.(0, `Spouštím ${availableTests[testType].name}...`);

      switch (testType) {
        case 'auth':
          await this.runAuthTests(suite, onProgress);
          break;
        case 'user-roles':
          await this.runUserRoleTests(suite, onProgress);
          break;
        case 'supabase-connection':
          await this.runSupabaseConnectionTests(suite, onProgress);
          break;
        case 'database-operations':
          await this.runDatabaseOperationTests(suite, onProgress);
          break;
        case 'rls-policies':
          await this.runRLSPolicyTests(suite, onProgress);
          break;
        case 'academy-data':
          await this.runAcademyTests(suite, onProgress);
          break;
        case 'community-features':
          await this.runCommunityTests(suite, onProgress);
          break;
      }

      suite.duration = Date.now() - startTime;
      this.results.set(testType, suite);
      onProgress?.(100, `✅ ${availableTests[testType].name} dokončeno`);

    } catch (error) {
      const errorResult: TestResult = {
        testName: 'Test Suite Error',
        status: 'failed',
        duration: Date.now() - startTime,
        error: error instanceof Error ? error.message : 'Neznámá chyba'
      };
      addTestResult(suite, errorResult);
      onProgress?.(100, `❌ ${availableTests[testType].name} selhalo`);
    } finally {
      this.isRunning = false;
    }

    return suite;
  }

  private async runAllTests(onProgress?: (progress: number, message: string) => void): Promise<TestSuite> {
    const allSuite = createTestSuite('Všechny testy');
    const testTypes: TestType[] = ['auth', 'user-roles', 'supabase-connection', 'database-operations', 'rls-policies'];
    
    for (let i = 0; i < testTypes.length; i++) {
      const testType = testTypes[i];
      const progress = Math.round((i / testTypes.length) * 100);
      
      onProgress?.(progress, `Spouštím ${availableTests[testType].name}...`);
      
      const result = await this.runTest(testType);
      
      // Sloučení výsledků
      result.tests.forEach(test => addTestResult(allSuite, test));
    }

    return allSuite;
  }

  private async runAuthTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    // Test přihlášení
    const loginTest = await this.executeTest(
      'Přihlášení uživatele',
      async () => {
        onProgress?.(25, 'Testování přihlášení...');
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          throw new Error('Uživatel není přihlášen');
        }
        return { success: true, message: 'Uživatel je přihlášen' };
      }
    );
    addTestResult(suite, loginTest);

    // Test session
    const sessionTest = await this.executeTest(
      'Session management',
      async () => {
        onProgress?.(50, 'Testování session...');
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          throw new Error('Session není aktivní');
        }
        return { success: true, message: 'Session je aktivní' };
      }
    );
    addTestResult(suite, sessionTest);

    // Test auth state
    const authStateTest = await this.executeTest(
      'Auth state listener',
      async () => {
        onProgress?.(75, 'Testování auth state...');
        return new Promise<any>((resolve) => {
          const { data } = supabase.auth.onAuthStateChange((event, session) => {
            data.subscription.unsubscribe();
            resolve({ success: true, message: 'Auth state listener funguje' });
          });
        });
      }
    );
    addTestResult(suite, authStateTest);

    onProgress?.(100, 'Auth testy dokončeny');
  }

  private async runUserRoleTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    // Test načtení role
    const roleTest = await this.executeTest(
      'Načtení uživatelské role',
      async () => {
        onProgress?.(50, 'Testování role...');
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          throw new Error('Uživatel není přihlášen');
        }

        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id)
          .maybeSingle();

        const role = roleData?.role || 'user';
        return { success: true, message: `Role uživatele: ${role}` };
      }
    );
    addTestResult(suite, roleTest);

    onProgress?.(100, 'Role testy dokončeny');
  }

  private async runSupabaseConnectionTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    const connectionTest = await this.executeTest(
      'Připojení k Supabase',
      async () => {
        onProgress?.(50, 'Testování připojení...');
        const result = await testSupabaseConnection();
        if (!result) {
          throw new Error('Připojení k Supabase selhalo');
        }
        return { success: true, message: 'Připojení k Supabase je funkční' };
      }
    );
    addTestResult(suite, connectionTest);

    onProgress?.(100, 'Připojení testy dokončeny');
  }

  private async runDatabaseOperationTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    const dbTest = await this.executeTest(
      'Databázové operace',
      async () => {
        onProgress?.(50, 'Testování CRUD operací...');
        
        // Zachytíme console.log výstup pro analýzu
        const logs: string[] = [];
        const originalLog = console.log;
        console.log = (...args) => {
          logs.push(args.join(' '));
          originalLog(...args);
        };

        await testCourseOperations();

        console.log = originalLog;

        // Zkontrolujeme jestli byly operace úspěšné
        const successLogs = logs.filter(log => log.includes('✅'));
        const errorLogs = logs.filter(log => log.includes('❌'));

        if (errorLogs.length > successLogs.length) {
          throw new Error(`Více chyb (${errorLogs.length}) než úspěchů (${successLogs.length})`);
        }

        return { success: true, message: `${successLogs.length} operací úspěšných` };
      }
    );
    addTestResult(suite, dbTest);

    onProgress?.(100, 'Databázové testy dokončeny');
  }

  private async runRLSPolicyTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    const rlsTest = await this.executeTest(
      'RLS Policies',
      async () => {
        onProgress?.(50, 'Testování RLS...');
        
        const logs: string[] = [];
        const originalLog = console.log;
        console.log = (...args) => {
          logs.push(args.join(' '));
          originalLog(...args);
        };

        await checkRLSPolicies();

        console.log = originalLog;

        const hasErrors = logs.some(log => log.includes('❌') || log.includes('⚠️'));
        
        if (hasErrors) {
          const errorLog = logs.find(log => log.includes('❌') || log.includes('⚠️'));
          throw new Error(`RLS problém: ${errorLog}`);
        }

        return { success: true, message: 'RLS policies fungují správně' };
      }
    );
    addTestResult(suite, rlsTest);

    onProgress?.(100, 'RLS testy dokončeny');
  }

  private async runAcademyTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    const academyTest = await this.executeTest(
      'Akademie funkčnost',
      async () => {
        onProgress?.(50, 'Testování akademie...');
        
        // Test načtení kurzů
        const { data: courses, error } = await supabase
          .from('courses')
          .select('*')
          .limit(5);

        if (error) {
          throw new Error(`Chyba při načítání kurzů: ${error.message}`);
        }

        return { success: true, message: `Načteno ${courses?.length || 0} kurzů` };
      }
    );
    addTestResult(suite, academyTest);

    onProgress?.(100, 'Akademie testy dokončeny');
  }

  private async runCommunityTests(suite: TestSuite, onProgress?: (progress: number, message: string) => void): Promise<void> {
    const communityTest = await this.executeTest(
      'Komunitní funkce',
      async () => {
        onProgress?.(50, 'Testování komunity...');
        
        // Test načtení komunitních příspěvků
        const { data: posts, error } = await supabase
          .from('community_posts')
          .select('*')
          .limit(5);

        if (error) {
          throw new Error(`Chyba při načítání příspěvků: ${error.message}`);
        }

        return { success: true, message: `Načteno ${posts?.length || 0} příspěvků` };
      }
    );
    addTestResult(suite, communityTest);

    onProgress?.(100, 'Komunita testy dokončeny');
  }

  private async executeTest(name: string, testFn: () => Promise<any>): Promise<TestResult> {
    const startTime = Date.now();
    
    try {
      await testFn();
      return {
        testName: name,
        status: 'passed',
        duration: Date.now() - startTime,
        details: 'Test prošel úspěšně'
      };
    } catch (error) {
      return {
        testName: name,
        status: 'failed',
        duration: Date.now() - startTime,
        error: error instanceof Error ? error.message : 'Neznámá chyba'
      };
    }
  }

  getResults(): Map<string, TestSuite> {
    return this.results;
  }

  isTestRunning(): boolean {
    return this.isRunning;
  }

  clearResults(): void {
    this.results.clear();
  }
}

export const testRunner = new TestRunner(); 