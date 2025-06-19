import '@testing-library/jest-dom';
import React from 'react';
import { vi } from 'vitest';

// Mock Supabase client
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: null },
        error: null
      }),
      getSession: vi.fn().mockResolvedValue({
        data: { session: null },
        error: null
      }),
      signInWithPassword: vi.fn().mockResolvedValue({
        data: { user: null, session: null },
        error: null
      }),
      signUp: vi.fn().mockResolvedValue({
        data: { user: null, session: null },
        error: null
      }),
      signInWithOAuth: vi.fn().mockResolvedValue({
        data: {},
        error: null
      }),
      signOut: vi.fn().mockResolvedValue({
        error: null
      }),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } }
      })),
    },
    from: vi.fn(() => {
      const createQueryBuilder = () => {
        const queryBuilder = {
          select: vi.fn(),
          insert: vi.fn(),
          update: vi.fn(),
          delete: vi.fn(),
          eq: vi.fn(),
          single: vi.fn().mockResolvedValue({ data: null, error: null }),
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
          limit: vi.fn(),
          order: vi.fn(),
          gte: vi.fn(),
          lte: vi.fn(),
          filter: vi.fn(),
        };
        
        // Make chainable methods return the queryBuilder
        queryBuilder.select.mockReturnValue(queryBuilder);
        queryBuilder.insert.mockReturnValue(queryBuilder);
        queryBuilder.update.mockReturnValue(queryBuilder);
        queryBuilder.delete.mockReturnValue(queryBuilder);
        queryBuilder.eq.mockReturnValue(queryBuilder);
        queryBuilder.limit.mockReturnValue(queryBuilder);
        queryBuilder.order.mockReturnValue(queryBuilder);
        queryBuilder.gte.mockReturnValue(queryBuilder);
        queryBuilder.lte.mockReturnValue(queryBuilder);
        queryBuilder.filter.mockReturnValue(queryBuilder);
        
        return queryBuilder;
      };
      
      return createQueryBuilder();
    }),
  },
}));

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
  useParams: () => ({}),
  useLocation: () => ({ pathname: '/' }),
  Link: ({ children, ...props }: any) => React.createElement('a', props, children),
  Navigate: ({ to }: any) => React.createElement('div', {}, `Navigate to ${to}`),
  Outlet: () => React.createElement('div', {}, 'Outlet'),
}));

// Mock toast
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

// Mock useAuth hook
vi.mock('@/hooks/use-auth', () => ({
  useAuth: vi.fn(() => ({
    user: null,
    isLoading: false,
    authMessage: null,
    clearAuthMessage: vi.fn(),
    signInWithPassword: vi.fn().mockResolvedValue({}),
    signUpWithPassword: vi.fn().mockResolvedValue({}),
    signInWithOAuth: vi.fn().mockResolvedValue({
      data: {},
      error: null
    }),
    signOut: vi.fn().mockResolvedValue({}),
  })),
}));

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    div: 'div',
    span: 'span',
    button: 'button',
    section: 'section',
    article: 'article',
    header: 'header',
    main: 'main',
    nav: 'nav',
    aside: 'aside',
  },
  AnimatePresence: ({ children }: any) => children,
})); 