import { motion } from 'framer-motion';
import { Home, ArrowUpDown, PiggyBank, Wallet, Target, Landmark, Plus, Settings, CalendarDays, ArrowUpRight, ChevronUp, Check } from 'lucide-react';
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

/** Desktop sidebar and a compact mobile menu trigger that leaves the Lovable badge clear. */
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

  const currentItem = items.find((item) => item.id === currentView) ?? items[0];
  const settingsLabel = t('settings.title').replace(/[⚙️]/g, '').trim();

  const selectView = (view: TabView) => {
    feedback.tap();
    onViewChange(view);
  };

  return (
    <nav
      aria-label="Navigation"
      className={cn('cashow-navigation fixed z-50 flex gap-2', className)}
    >
      <div className="desktop-brand"><span className="brand-symbol">C<span /></span><span>cashow<span className="text-muted-foreground">.</span></span></div>
      <div className="desktop-nav-caption">{t('dashboard.subtitle')}</div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" aria-label={t('nav.menu')} className="mobile-nav-trigger liquid-bar lg:hidden">
            <currentItem.icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.8} />
            <span className="mobile-nav-current">{currentItem.label}</span>
            <ChevronUp className="h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="top"
          align="start"
          sideOffset={8}
          collisionPadding={12}
          className="mobile-nav-menu max-h-[70vh] w-56 overflow-y-auto rounded-2xl p-2 lg:hidden"
        >
          {onAdd && (
            <>
              <DropdownMenuItem onSelect={() => { feedback.tap(); onAdd(); }} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 font-medium">
                <Plus className="h-4 w-4" strokeWidth={1.8} />
                <span>{t('addTransaction.button')}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          {items.map((item) => {
            const active = currentView === item.id;
            return (
              <DropdownMenuItem
                key={item.id}
                aria-current={active ? 'page' : undefined}
                onSelect={() => selectView(item.id)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3',
                  active && 'bg-accent text-accent-foreground'
                )}
              >
                <item.icon className="h-4 w-4" strokeWidth={1.8} />
                <span>{item.label}</span>
                {active && <Check className="ml-auto h-4 w-4" />}
              </DropdownMenuItem>
            );
          })}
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
