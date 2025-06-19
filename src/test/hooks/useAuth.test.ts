import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '@/hooks/use-auth';
import { supabase } from '@/integrations/supabase/client';

// Mock toast
const mockToast = vi.fn();
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast })
}));

// Mock navigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate
}));

describe('useAuth Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading state', () => {
    const { result } = renderHook(() => useAuth());
    
    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it('should handle successful sign in', async () => {
    const mockUser = { id: '123', email: 'test@example.com' };
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.signInWithPassword.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.signInWithPassword('test@example.com', 'password');
    });

    expect(mockSupabaseAuth.signInWithPassword).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password'
    });
    expect(mockToast).toHaveBeenCalledWith({
      title: 'Přihlášení úspěšné',
      description: 'Vítejte zpět!'
    });
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });

  it('should handle sign in error', async () => {
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid credentials' }
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.signInWithPassword('test@example.com', 'wrongpassword');
    });

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Chyba při přihlášení',
      description: 'Invalid credentials',
      variant: 'destructive'
    });
  });

  it('should handle successful sign up', async () => {
    const mockUser = { id: '123', email: 'test@example.com', identities: [{}] };
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.signUp.mockResolvedValue({
      data: { user: mockUser },
      error: null
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.signUpWithPassword('test@example.com', 'password123');
    });

    expect(mockSupabaseAuth.signUp).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
      options: {
        emailRedirectTo: `${window.location.origin}/ucet/callback`
      }
    });
    expect(result.current.authMessage).toEqual({
      type: 'success',
      title: 'Registrace úspěšná!',
      description: 'Zkontrolujte svůj e-mail a klikněte na odkaz pro dokončení registrace.'
    });
  });

  it('should handle OAuth sign in', async () => {
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.signInWithOAuth.mockResolvedValue({
      data: {},
      error: null
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.signInWithOAuth('google');
    });

    expect(mockSupabaseAuth.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/ucet/callback`
      }
    });
  });

  it('should handle sign out', async () => {
    const mockSupabaseAuth = supabase.auth as any;
    
    mockSupabaseAuth.signOut.mockResolvedValue({
      error: null
    });

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.signOut();
    });

    expect(mockSupabaseAuth.signOut).toHaveBeenCalled();
    expect(mockToast).toHaveBeenCalledWith({
      title: 'Odhlášení úspěšné',
      description: 'Byl jste úspěšně odhlášen'
    });
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
}); 