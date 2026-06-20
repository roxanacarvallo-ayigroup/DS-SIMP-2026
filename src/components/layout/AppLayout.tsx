import * as React from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sidebar, type SidebarItem } from '@/components/layout/Sidebar';
import { AppHeader } from '@/components/layout/AppHeader';

export interface AppLayoutProps {
  sidebarItems: SidebarItem[];
  onSidebarItemClick?: (item: SidebarItem) => void;
  sidebarLogo?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  headerTitle?: string;
  headerActions?: React.ReactNode;
  headerUserMenu?: React.ReactNode;
  defaultCollapsed?: boolean;
  children: React.ReactNode;
  className?: string;
}

function AppLayout({
  sidebarItems,
  onSidebarItemClick,
  sidebarLogo,
  sidebarFooter,
  headerTitle,
  headerActions,
  headerUserMenu,
  defaultCollapsed = false,
  children,
  className,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);

  const collapseButton = (
    <button
      type="button"
      onClick={() => setCollapsed((prev) => !prev)}
      title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
      className={cn(
        'w-full flex items-center justify-center py-2 text-white/60 hover:text-white transition-colors',
        !collapsed && 'gap-2'
      )}
    >
      {collapsed ? <PanelLeftOpen size={18} strokeWidth={1.5} /> : <PanelLeftClose size={18} strokeWidth={1.5} />}
      {!collapsed && <span className="text-xs font-medium">Colapsar</span>}
    </button>
  );

  return (
    <div className={cn('flex h-screen overflow-hidden bg-background-alt', className)}>
      <Sidebar
        items={sidebarItems}
        collapsed={collapsed}
        onItemClick={onSidebarItemClick}
        logo={sidebarLogo}
        footer={
          <>
            {sidebarFooter}
            {collapseButton}
          </>
        }
      />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AppHeader
          title={headerTitle}
          actions={headerActions}
          userMenu={headerUserMenu}
        />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export { AppLayout };
