import { createBrowserRouter, redirect } from 'react-router';
import { PageLoader } from './components/PageLoader';

function requireAuth() {
  const isLoggedIn = localStorage.getItem('focusaid_logged_in') === 'true';
  if (!isLoggedIn) {
    throw redirect('/login');
  }
  return null;
}

function redirectIfAuthed() {
  const isLoggedIn = localStorage.getItem('focusaid_logged_in') === 'true';
  if (isLoggedIn) {
    throw redirect('/dashboard/overview');
  }
  return null;
}

export const createRouter = () =>
  createBrowserRouter([
    {
      path: '/',
      HydrateFallback: PageLoader,
      lazy: async () => {
        const { LandingPage } = await import('./components/landing/LandingPage');
        return { Component: LandingPage };
      },
    },
    {
      path: '/login',
      loader: redirectIfAuthed,
      HydrateFallback: PageLoader,
      lazy: async () => {
        const { LoginPage } = await import('./components/login/LoginPage');
        return { Component: LoginPage };
      },
    },
    {
      path: '/dashboard',
      loader: requireAuth,
      HydrateFallback: PageLoader,
      lazy: async () => {
        const { Dashboard } = await import('./components/dashboard/Dashboard');
        return { Component: Dashboard };
      },
      children: [
        {
          index: true,
          loader: () => { throw redirect('/dashboard/overview'); },
          HydrateFallback: PageLoader,
        },
        {
          path: 'overview',
          HydrateFallback: PageLoader,
          lazy: async () => {
            const { OverviewTab } = await import('./components/dashboard/OverviewTab');
            return { Component: OverviewTab };
          },
        },
        {
          path: 'courses',
          HydrateFallback: PageLoader,
          lazy: async () => {
            const { CoursesTab } = await import('./components/dashboard/CoursesTab');
            return { Component: CoursesTab };
          },
        },
        {
          path: 'courses/:courseId',
          HydrateFallback: PageLoader,
          lazy: async () => {
            const { CourseDetailPage } = await import('./components/dashboard/CourseDetailPage');
            return { Component: CourseDetailPage };
          },
        },
        {
          path: 'rewards',
          HydrateFallback: PageLoader,
          lazy: async () => {
            const { RewardsTab } = await import('./components/dashboard/RewardsTab');
            return { Component: RewardsTab };
          },
        },
        {
          path: 'settings',
          HydrateFallback: PageLoader,
          lazy: async () => {
            const { SettingsTab } = await import('./components/dashboard/SettingsTab');
            return { Component: SettingsTab };
          },
        },
      ],
    },
    {
      path: '*',
      loader: () => { throw redirect('/login'); },
      HydrateFallback: PageLoader,
      Component: PageLoader,
    },
  ]);