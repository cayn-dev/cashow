import { motion } from 'framer-motion';
import { Home, ArrowUpDown, PiggyBank, Wallet, Target, Landmark, Plus, Settings, CalendarDays, ArrowUpRight, MoreHorizontal, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useFeedback } from '@/hooks/useFeedback';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type TabView = 'dashboard' | 'transactions' | 'salary' | 'savings' | 'budget' | 'calendar' | 'accounts';

interface LiquidTabBarProps {
  currentView: TabView;
  onViewChange: (view: TabView) => void;
  onOpenSettings?: () => void;
  onAdd?: () => void;
  className?: string;
}

/** Desktop sidebar and a five-slot mobile dock; secondary views stay in the More menu. */
export function LiquidTabBar({ currentView, onViewChange, onAdd, onOpenSettings, className }: LiquidTabBarProps) {
  const { t } = useLanguage();
  const feedback = useFeedback();

  const items: { id: TabView; label: string; icon: typeof Home }[] = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: Home },
    { id: 'transactions', label: t('nav.transactions'), icon: ArrowUpDown },
    { id: 'accounts', label: t('nav.accounts'), icon: Landmark },
    { id: 'budget', label: t('nav.budget'), icon: PiggyBank },
    { id: 'salary', label: t('nav.salary'), icon: Wallet },
    { id: 'savings', label: t('nav.savings'), icon: Target },
    { id: 'calendar', label: t('nav.calendar'), icon: CalendarDays },
  ];

  const primaryItems = items.filter((item) => ['dashboard', 'transactions', 'budget'].includes(item.id));
  const secondaryItems = items.filter((item) => !primaryItems.includes(item));
  const moreActive = secondaryItems.some((item) => item.id === currentView);
  const settingsLabel = t('settings.title').replace(/[⚙️]/g, '').trim();

  const selectView = (view: TabView) => {
    feedback.tap();
    onViewChange(view);
  };

  const renderMobileItem = (item: (typeof items)[number]) => {
    const active = currentView === item.id;
    return (
      <button
        key={item.id}
        type="button"
        aria-label={item.label}
        aria-current={active ? 'page' : undefined}
        onClick={() => selectView(item.id)}
        className={cn(
          'mobile-nav-item relative flex h-14 min-w-0 flex-col items-center justify-center rounded-2xl px-1 tap-shrink',
          active ? 'text-foreground' : 'text-muted-foreground'
        )}
      >
        {active && (
          <motion.span
            layoutId="mobile-tab-pill"
            className="mobile-active-pill absolute inset-0 rounded-2xl"
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          />
        )}
        <span className="relative flex min-w-0 flex-col items-center gap-1">
          <item.icon className="h-[19px] w-[19px] shrink-0" strokeWidth={1.8} />
          <span className="mobile-nav-label max-w-full truncate text-[10px] font-medium leading-none">{item.label}</span>
        </span>
      </button>
    );
  };

  return (
    <nav
      aria-label="Navigation"
      className={cn('cashow-navigation fixed z-50 flex gap-2', className)}
    >
      <div className="desktop-brand"><span className="brand-symbol">C<span /></span><span>cashow<span className="text-muted-foreground">.</span></span></div>
      <div className="desktop-nav-caption">{t('dashboard.subtitle')}</div>

      <div className="mobile-nav liquid-bar lg:hidden">
        {primaryItems.slice(0, 2).map(renderMobileItem)}
        {onAdd ? (
          <button
            type="button"
            aria-label={t('addTransaction.button')}
            onClick={() => { feedback.tap(); onAdd(); }}
            className="mobile-nav-add flex items-center justify-center rounded-full bg-primary text-primary-foreground tap-shrink"
          >
            <Plus className="h-5 w-5" strokeWidth={1.9} />
          </button>
        ) : <span aria-hidden="true" />}
        {primaryItems.slice(2).map(renderMobileItem)}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label={t('nav.more')}
              aria-current={moreActive ? 'page' : undefined}
              className={cn(
                'mobile-nav-item relative flex h-14 min-w-0 flex-col items-center justify-center rounded-2xl px-1 tap-shrink',
                moreActive ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {moreActive && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  className="mobile-active-pill absolute inset-0 rounded-2xl"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative flex min-w-0 flex-col items-center gap-1">
                <MoreHorizontal className="h-[19px] w-[19px] shrink-0" strokeWidth={1.8} />
                <span className="mobile-nav-label max-w-full truncate text-[10px] font-medium leading-none">{t('nav.more')}</span>
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="end" sideOffset={12} className="mobile-more-menu w-56 rounded-2xl p-2">
            {secondaryItems.map((item) => (
              <DropdownMenuItem
                key={item.id}
                onSelect={() => selectView(item.id)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3',
                  currentView === item.id && 'bg-accent text-accent-foreground'
                )}
              >
                <item.icon className="h-4 w-4" strokeWidth={1.8} />
                <span>{item.label}</span>
                {currentView === item.id && <Check className="ml-auto h-4 w-4" />}
              </DropdownMenuItem>
            ))}
            {onOpenSettings && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => { feedback.tap(); onOpenSettings(); }} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3">
                  <Settings className="h-4 w-4" strokeWidth={1.8} />
                  <span>{settingsLabel}</span>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="liquid-bar nav-items hidden gap-0.5 py-1.5 pl-1.5 pr-3 min-w-0 overflow-x-auto no-scrollbar lg:flex">
        {items.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              onClick={() => selectView(item.id)}
              className="nav-item relative h-11 shrink-0 rounded-full px-3.5 tap-shrink"
            >
              {active && (
                <motion.span
                  layoutId="liquid-tab-pill"
                  className="absolute inset-0 rounded-full liquid-pill-active"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className={cn('relative flex items-center gap-1.5', active ? 'text-primary-foreground' : 'text-muted-foreground')}>
                <item.icon className="w-[18px] h-[18px]" strokeWidth={1.8} />
                <span className={cn('nav-label text-[13px] font-medium whitespace-nowrap', !active && 'hidden lg:inline')}>{item.label}</span>
              </span>
            </button>
          );
        })}
      </div>
      {onAdd && (
        <button
          type="button"
          aria-label={t('addTransaction.button')}
          onClick={() => { feedback.tap(); onAdd(); }}
          className="nav-add liquid-bar hidden h-14 w-14 shrink-0 justify-center text-foreground tap-shrink lg:flex"
        >
          <Plus className="w-5 h-5" strokeWidth={1.8} /><span className="hidden lg:inline text-sm">{t('addTransaction.button')}</span>
        </button>
      )}
      {onOpenSettings && <button type="button" className="desktop-settings" onClick={onOpenSettings}><Settings className="w-4 h-4" />{settingsLabel}<ArrowUpRight className="w-4 h-4 ml-auto" /></button>}
    </nav>
  );
}
