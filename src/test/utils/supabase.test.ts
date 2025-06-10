import { describe, it, expect, vi, beforeEach } from 'vitest';
import { supabase } from '@/integrations/supabase/client';
import { testSupabaseConnection, testCourseOperations } from '@/utils/testCRUD';

describe('Supabase Operations', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Connection Tests', () => {
    it('should connect to Supabase successfully', async () => {
      const mockSupabaseFrom = supabase.from as any;
      
      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: { count: 10 },
          error: null
        })
      });

      const result = await testSupabaseConnection();
      
      expect(result).toBe(true);
      expect(mockSupabaseFrom).toHaveBeenCalledWith('courses');
    });

    it('should handle connection errors', async () => {
      const mockSupabaseFrom = supabase.from as any;
      
      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Connection failed' }
        })
      });

      const result = await testSupabaseConnection();
      
      expect(result).toBe(false);
    });
  });

  describe('Database CRUD Operations', () => {
    it('should list courses successfully', async () => {
      const mockCourses = [
        { id: '1', title: 'Course 1', slug: 'course-1' },
        { id: '2', title: 'Course 2', slug: 'course-2' }
      ];

      const mockSupabaseFrom = supabase.from as any;
      const mockSupabaseAuth = supabase.auth as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: { id: 'user-123', email: 'test@example.com' } },
        error: null
      });

      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: mockCourses,
          error: null
        })
      });

      // Mock console.log to capture test output
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      await testCourseOperations();

      expect(consoleSpy).toHaveBeenCalledWith('✅ List courses successful:', 2, 'courses found');
      
      consoleSpy.mockRestore();
    });

    it('should handle course listing errors', async () => {
      const mockSupabaseFrom = supabase.from as any;
      const mockSupabaseAuth = supabase.auth as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: { id: 'user-123', email: 'test@example.com' } },
        error: null
      });

      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Database error' }
        })
      });

      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await testCourseOperations();

      expect(consoleErrorSpy).toHaveBeenCalledWith('❌ List courses failed:', { message: 'Database error' });
      
      consoleErrorSpy.mockRestore();
    });

    it('should test user authentication', async () => {
      const mockUser = { id: 'user-123', email: 'test@example.com' };
      const mockSupabaseAuth = supabase.auth as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: mockUser },
        error: null
      });

      // Mock other supabase operations for the test
      const mockSupabaseFrom = supabase.from as any;
      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        delete: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({ data: [], error: null }),
        mockResolvedValue: vi.fn().mockResolvedValue({ data: [], error: null })
      });

      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      await testCourseOperations();

      expect(consoleSpy).toHaveBeenCalledWith('✅ Current user:', 'test@example.com');
      
      consoleSpy.mockRestore();
    });

    it('should handle authentication errors', async () => {
      const mockSupabaseAuth = supabase.auth as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: null },
        error: { message: 'User not authenticated' }
      });

      // Mock other operations
      const mockSupabaseFrom = supabase.from as any;
      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({ data: [], error: null })
      });

      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      await testCourseOperations();

      expect(consoleErrorSpy).toHaveBeenCalledWith('❌ Get user failed:', { message: 'User not authenticated' });
      
      consoleErrorSpy.mockRestore();
    });
  });

  describe('RLS Policy Tests', () => {
    it('should handle RLS policy validation', async () => {
      const mockUser = { id: 'user-123', email: 'test@example.com', role: 'user' };
      const mockSupabaseAuth = supabase.auth as any;
      const mockSupabaseFrom = supabase.from as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: mockUser },
        error: null
      });

      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [{ id: 'course-1' }],
          error: null
        })
      });

      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      // Import and test RLS check function
      const { checkRLSPolicies } = await import('@/utils/testCRUD');
      await checkRLSPolicies();

      expect(consoleSpy).toHaveBeenCalledWith('✅ User authenticated:', 'test@example.com');
      expect(consoleSpy).toHaveBeenCalledWith('✅ Basic course access working');
      
      consoleSpy.mockRestore();
    });

    it('should detect RLS policy blocks', async () => {
      const mockUser = { id: 'user-123', email: 'test@example.com' };
      const mockSupabaseAuth = supabase.auth as any;
      const mockSupabaseFrom = supabase.from as any;
      
      mockSupabaseAuth.getUser.mockResolvedValue({
        data: { user: mockUser },
        error: null
      });

      mockSupabaseFrom.mockReturnValue({
        select: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Insufficient privileges' }
        })
      });

      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      const { checkRLSPolicies } = await import('@/utils/testCRUD');
      await checkRLSPolicies();

      expect(consoleSpy).toHaveBeenCalledWith('⚠️  Course access blocked - check RLS policies');
      
      consoleSpy.mockRestore();
    });
  });
}); 