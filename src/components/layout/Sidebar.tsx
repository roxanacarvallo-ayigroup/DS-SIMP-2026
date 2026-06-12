import * as React from 'react';
import { type LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href?: string;
  active?: boolean;
  badge?: string | number;
  children?: SidebarItem[];
}

export interface SidebarProps {
  items: SidebarItem[];
  onItemClick?: (item: SidebarItem) => void;
  collapsed?: boolean;
  logo?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

function Sidebar({
  items,
  onItemClick,
  collapsed = false,
  logo,
  footer,
  className,
}: SidebarProps) {
  const [openSubmenu, setOpenSubmenu] = React.useState<string | null>(null);

  const handleItemClick = (item: SidebarItem) => {
    if (item.children) {
      setOpenSubmenu((prev) => (prev === item.id ? null : item.id));
    } else {
      onItemClick?.(item);
    }
  };

  return (
    <nav
      className={cn(
        'flex flex-col h-full bg-sidebar text-sidebar-foreground py-4 transition-all duration-300',
        collapsed ? 'w-[60px]' : 'w-[240px]',
        className
      )}
    >
      {/* Logo */}
      {logo && (
        <div className={cn('px-4 mb-4 flex items-center', collapsed ? 'justify-center' : 'gap-3')}>
          {logo}
          {!collapsed && (
            <span className="text-sm font-semibold tracking-tight truncate" />
          )}
        </div>
      )}

      {/* Items */}
      <div className="flex flex-col gap-0.5 flex-1">
        {items.map((item) => {
          const isSubmenuOpen = openSubmenu === item.id;
          const isActive = item.active ||
            (item.children?.some((c) => c.active) ?? false);

          return (
            <div key={item.id}>
              <button
                onClick={() => handleItemClick(item)}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'w-full h-[50px] flex items-center px-4 transition-colors relative group overflow-hidden',
                  isActive
                    ? 'text-white bg-white/20 border-l-4 border-white'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                )}
              >
                {isActive && (
                  <div className="absolute inset-y-0 left-0 w-1 bg-white rounded-r-sm" />
                )}
                <div className="min-w-[24px] flex items-center justify-center">
                  <item.icon size={22} strokeWidth={1.5} />
                </div>
                {!collapsed && (
                  <>
                    <span className="ml-3 text-sm font-medium whitespace-nowrap flex-1 text-left truncate">
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span className="ml-auto text-[10px] font-bold bg-white/20 text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                        {item.badge}
                      </span>
                    )}
                    {item.children && (
                      <ChevronRight
                        size={14}
                        className={cn(
                          'ml-1 transition-transform duration-200 text-white/50',
                          isSubmenuOpen && 'rotate-90'
                        )}
                      />
                    )}
                  </>
                )}
              </button>

              {/* Submenu */}
              {item.children && isSubmenuOpen && !collapsed && (
                <div className="overflow-hidden bg-black/10">
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => onItemClick?.(child)}
                      className={cn(
                        'w-full h-[42px] flex items-center pl-12 pr-4 transition-colors',
                        child.active
                          ? 'text-white font-semibold bg-white/10'
                          : 'text-white/60 hover:text-white hover:bg-white/10'
                      )}
                    >
                      <span className="text-[13px] whitespace-nowrap">{child.label}</span>
                      {child.active && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/80" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer slot */}
      {footer && (
        <div className="border-t border-white/10 pt-2 pb-2">
          {footer}
        </div>
      )}
    </nav>
  );
}

export { Sidebar };
