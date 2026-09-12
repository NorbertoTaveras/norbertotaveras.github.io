import type { HTMLAttributes, ReactNode } from 'react';

interface PageContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function PageContainer({ children, className = '', ...props }: PageContainerProps) {
  return (
    <div className={`w-full ${className}`} {...props}>
      {children}
    </div>
  );
}
