import './index.css';

// ─── UI Base atoms ─────────────────────────────────────────────────────────────
export { Button, buttonVariants } from './components/ui/button';
export type { ButtonProps } from './components/ui/button';
export { Input } from './components/ui/input';
export type { InputProps } from './components/ui/input';
export { Label } from './components/ui/label';
export { Badge, badgeVariants } from './components/ui/badge';
export type { BadgeProps } from './components/ui/badge';
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from './components/ui/select';
export { Separator } from './components/ui/separator';
export { Skeleton } from './components/ui/skeleton';
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from './components/ui/table';
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from './components/ui/dialog';
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from './components/ui/sheet';
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/ui/tooltip';

// ─── Molecules ────────────────────────────────────────────────────────────────
export { StatusBadge, statusBadgeVariants } from './components/molecules/StatusBadge';
export type { StatusBadgeProps, BadgeStatus, BadgeSize } from './components/molecules/StatusBadge';
export { ActionIcon } from './components/molecules/ActionIcon';
export type { ActionIconProps } from './components/molecules/ActionIcon';
export { FormInput } from './components/molecules/FormInput';
export type { FormInputProps } from './components/molecules/FormInput';
export { FormSelect } from './components/molecules/FormSelect';
export type { FormSelectProps, SelectOption } from './components/molecules/FormSelect';
export { FormTextarea } from './components/molecules/FormTextarea';
export type { FormTextareaProps } from './components/molecules/FormTextarea';
export { PageHeader } from './components/molecules/PageHeader';
export type { PageHeaderProps } from './components/molecules/PageHeader';
export { Spinner } from './components/molecules/Spinner';
export type { SpinnerProps, SpinnerSize } from './components/molecules/Spinner';
export { EmptyState } from './components/molecules/EmptyState';
export type { EmptyStateProps } from './components/molecules/EmptyState';
export { TabBar } from './components/molecules/TabBar';
export type { TabBarProps, TabItem } from './components/molecules/TabBar';
export { InfoField } from './components/molecules/InfoField';
export type { InfoFieldProps } from './components/molecules/InfoField';
export { SectionContainer } from './components/molecules/SectionContainer';
export type { SectionContainerProps } from './components/molecules/SectionContainer';
export { AlertBanner, alertBannerVariants } from './components/molecules/AlertBanner';
export type { AlertBannerProps, AlertBannerVariant } from './components/molecules/AlertBanner';
export { ToggleButtonGroup } from './components/molecules/ToggleButtonGroup';
export type { ToggleButtonGroupProps, ToggleOption } from './components/molecules/ToggleButtonGroup';
export { StateTransition } from './components/molecules/StateTransition';
export type { StateTransitionProps } from './components/molecules/StateTransition';

// ─── Organisms ────────────────────────────────────────────────────────────────
export { DataTable } from './components/organisms/DataTable';
export type { DataTableProps } from './components/organisms/DataTable';
export { Drawer } from './components/organisms/Drawer';
export type { DrawerProps, DrawerSize } from './components/organisms/Drawer';
export { ConfirmModal } from './components/organisms/ConfirmModal';
export type { ConfirmModalProps, ConfirmModalVariant } from './components/organisms/ConfirmModal';
export { BulkActionBar } from './components/organisms/BulkActionBar';
export type { BulkActionBarProps } from './components/organisms/BulkActionBar';
export { Timeline, TimelineEvent } from './components/organisms/Timeline';
export type { TimelineProps, TimelineEventProps } from './components/organisms/Timeline';
export { ActionMenu } from './components/organisms/ActionMenu';
export type { ActionMenuProps, ActionMenuItem } from './components/organisms/ActionMenu';

// ─── Layout ──────────────────────────────────────────────────────────────────
export { AppHeader } from './components/layout/AppHeader';
export type { AppHeaderProps } from './components/layout/AppHeader';
export { Sidebar } from './components/layout/Sidebar';
export type { SidebarProps, SidebarItem } from './components/layout/Sidebar';
export { AppLayout } from './components/layout/AppLayout';
export type { AppLayoutProps } from './components/layout/AppLayout';
export { ListPageTemplate } from './components/layout/ListPageTemplate';
export type { ListPageTemplateProps } from './components/layout/ListPageTemplate';
export { DetailPageTemplate } from './components/layout/DetailPageTemplate';
export type { DetailPageTemplateProps } from './components/layout/DetailPageTemplate';

// ─── Icons ───────────────────────────────────────────────────────────────────
export * from './components/layout/icons';

// ─── Lib ─────────────────────────────────────────────────────────────────────
export { cn } from './lib/utils';
