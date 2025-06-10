import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useUserRoles } from '@/hooks/useUserRoles';
import { supabase } from '@/integrations/supabase/client';

// Mock toast
const mockToast = vi.fn();
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast })
}));

describe('useUserRoles Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading state', () => {
    const { result } = renderHook(() => useUserRoles());
    
    expect(result.current.isLoading).toBe(true);
    expect(result.current.userRole).toBeNull();
    expect(result.current.isAdmin).toBe(false);
  });

  it('should set user role to null when no user', async () => {
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.getUser.mockResolvedValue({
      data: { user: null },
      error: null
    });

    const { result } = renderHook(() => useUserRoles());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.userRole).toBeNull();
    expect(result.current.isAdmin).toBe(false);
  });

  it('should set admin role for admin user', async () => {
    const mockUser = { id: 'user-123', email: 'admin@example.com' };
    const mockSupabaseAuth = supabase.auth as any;
    const mockSupabaseFrom = supabase.from as any;
    
    mockSupabaseAuth.getUser.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    mockSupabaseFrom.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({
        data: { role: 'admin' },
        error: null
      })
    });

    const { result } = renderHook(() => useUserRoles());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.userRole).toBe('admin');
    expect(result.current.isAdmin).toBe(true);
  });

  it('should set user role for regular user', async () => {
    const mockUser = { id: 'user-123', email: 'user@example.com' };
    const mockSupabaseAuth = supabase.auth as any;
    const mockSupabaseFrom = supabase.from as any;
    
    mockSupabaseAuth.getUser.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    mockSupabaseFrom.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({
        data: { role: 'user' },
        error: null
      })
    });

    const { result } = renderHook(() => useUserRoles());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.userRole).toBe('user');
    expect(result.current.isAdmin).toBe(false);
  });

  it('should handle error and default to user role', async () => {
    const mockUser = { id: 'user-123', email: 'user@example.com' };
    const mockSupabaseAuth = supabase.auth as any;
    const mockSupabaseFrom = supabase.from as any;
    
    mockSupabaseAuth.getUser.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    mockSupabaseFrom.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({
        data: null,
        error: { code: 'PGRST116', message: 'No rows found' }
      })
    });

    const { result } = renderHook(() => useUserRoles());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.userRole).toBe('user');
    expect(result.current.isAdmin).toBe(false);
  });

  it('should handle database errors gracefully', async () => {
    const mockUser = { id: 'user-123', email: 'user@example.com' };
    const mockSupabaseAuth = supabase.auth as any;
    const mockSupabaseFrom = supabase.from as any;
    
    mockSupabaseAuth.getUser.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    mockSupabaseFrom.mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({
        data: null,
        error: { code: 'OTHER_ERROR', message: 'Database error' }
      })
    });

    const { result } = renderHook(() => useUserRoles());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.userRole).toBe('user');
    expect(result.current.isAdmin).toBe(false);
    expect(mockToast).toHaveBeenCalledWith({
      title: 'Chyba načítání role',
      description: 'Nepodařilo se načíst vaši uživatelskou roli.',
      variant: 'destructive'
    });
  });
}); 