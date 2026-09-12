import { usePageMeta } from '../hooks/usePageMeta';
import { pageDefinitionForPath } from '../data/site';

interface PageMetaProps {
  title?: string;
  description?: string;
  path: string;
  type?: 'website' | 'article';
}

export function PageMeta({ path, title, description, type }: PageMetaProps) {
  const definition = pageDefinitionForPath(path);
  const resolvedTitle = title ?? definition?.title ?? 'Page Not Found | Norberto Taveras';
  const resolvedDescription = description ?? definition?.description ?? 'The requested page could not be found.';

  usePageMeta({ path, title: resolvedTitle, description: resolvedDescription, type });
  return null;
}
