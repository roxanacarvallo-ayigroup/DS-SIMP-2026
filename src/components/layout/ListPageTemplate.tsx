import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ListPageTemplateProps {
  header: React.ReactNode;
  tabs?: React.ReactNode;
  bulkBar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

function ListPageTemplate({ header, tabs, bulkBar, children, className }: ListPageTemplateProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {header}
      {tabs}
      {bulkBar}
      {children}
    </div>
  );
}

export { ListPageTemplate };
