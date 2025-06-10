import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { supabase } from '@/integrations/supabase/client';

export interface TestResult {
  testName: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  error?: string;
  details?: string;
}

export interface TestSuite {
  suiteName: string;
  tests: TestResult[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  duration: number;
}

// Mock data pro testy
export const mockUser = {
  id: 'test-user-id',
  email: 'test@example.com',
  created_at: new Date().toISOString(),
  user_metadata: {
    first_name: 'Test',
    last_name: 'User'
  }
};

export const mockCourse = {
  id: 'test-course-id',
  title: 'Test Course',
  description: 'Test course description',
  slug: 'test-course',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  is_published: true
};

export const mockAgent = {
  id: 'test-agent-id',
  name: 'Test Agent',
  description: 'Test agent description',
  category: 'AI Assistant',
  created_at: new Date().toISOString(),
  is_published: true
};

// Utility funkce pro vytváření testů
export const createTestSuite = (suiteName: string): TestSuite => ({
  suiteName,
  tests: [],
  totalTests: 0,
  passedTests: 0,
  failedTests: 0,
  skippedTests: 0,
  duration: 0
});

export const addTestResult = (suite: TestSuite, result: TestResult): void => {
  suite.tests.push(result);
  suite.totalTests++;
  
  switch (result.status) {
    case 'passed':
      suite.passedTests++;
      break;
    case 'failed':
      suite.failedTests++;
      break;
    case 'skipped':
      suite.skippedTests++;
      break;
  }
  
  suite.duration += result.duration;
};

// Helper pro simulaci async operací
export const simulateAsyncOperation = (duration: number = 100): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, duration));
};

// Helper pro mock Supabase responses
export const mockSupabaseResponse = (data: any, error: any = null) => ({
  data,
  error,
  status: error ? 400 : 200,
  statusText: error ? 'Bad Request' : 'OK'
});

// Reset všech mock funkcí
export const resetAllMocks = () => {
  vi.clearAllMocks();
};

// Setup pro každý test
export const setupTest = () => {
  beforeEach(() => {
    resetAllMocks();
  });
  
  afterEach(() => {
    resetAllMocks();
  });
}; 