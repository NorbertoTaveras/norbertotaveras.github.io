import { matchPath } from 'react-router-dom';
import type { ProjectCategory } from '../types/content';
import { projectBySlug } from './projects';

export interface DetailNavigationContext {
  backLabel: string;
  backTo: string;
}

const projectParents: Record<ProjectCategory, DetailNavigationContext> = {
  professional: {
    backLabel: 'Back to Professional Work',
    backTo: '/work/professional',
  },
  personal: {
    backLabel: 'Back to Personal Projects',
    backTo: '/work/personal',
  },
  'open-source': {
    backLabel: 'Back to Open Source',
    backTo: '/work/open-source',
  },
};

function routeOrigin(state: unknown) {
  if (!state || typeof state !== 'object' || !('from' in state)) return null;
  return typeof state.from === 'string' ? state.from : null;
}

export function detailNavigationForPath(pathname: string, state?: unknown): DetailNavigationContext | null {
  const workMatch = matchPath({ path: '/work/:slug', end: true }, pathname);
  const project = projectBySlug(workMatch?.params.slug);
  if (project) {
    const parent = projectParents[project.category];
    if (routeOrigin(state) === '/work') {
      return {
        backLabel: 'Back to Work',
        backTo: '/work',
      };
    }
    return parent;
  }

  const labMatch = matchPath({ path: '/lab/:slug', end: true }, pathname);
  if (labMatch?.params.slug) {
    return {
      backLabel: 'Back to Lab',
      backTo: '/lab',
    };
  }

  return null;
}
