import { motion } from 'framer-motion';
import { Home, ArrowUpDown, PiggyBank, Wallet, Target, Landmark, Plus, Settings, CalendarDays, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useFeedback } from '@/hooks/useFeedback';

export type TabView = 'dashboard' | 'transactions' | 'salary' | 'savings' | 'budget' | 'calendar' | 'accounts';

interface LiquidTabBarProps {
  currentView: TabView;
  onViewChange: (view: TabView) => void;
  onOpenSettings?: () => void;
  onAdd?: () => void;
  className?: string;
}

/** Minimal floating pill: active tab shows icon + label, others icon only; separate round add button. */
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

  return (
    <nav
      aria-label="Navigation"
      className={cn(
        'cashow-navigation fixed z-50 flex gap-2',
        className
      )}
    >
      <div className="desktop-brand"><span className="brand-symbol">C<span /></span><span>cashow<span className="text-muted-foreground">.</span></span></div>
      <div className="desktop-nav-caption">{t('dashboard.subtitle')}</div>
      <div className="liquid-bar nav-items gap-0.5 py-1.5 pl-1.5 pr-3 min-w-0 overflow-x-auto no-scrollbar">
        {items.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              onClick={() => { feedback.tap(); onViewChange(item.id); }}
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
          className="nav-add liquid-bar h-14 w-14 shrink-0 justify-center text-foreground tap-shrink"
        >
          <Plus className="w-5 h-5" strokeWidth={1.8} /><span className="hidden lg:inline text-sm">{t('addTransaction.button')}</span>
        </button>
      )}
      {onOpenSettings && <button type="button" className="desktop-settings" onClick={onOpenSettings}><Settings className="w-4 h-4" />{t('settings.title').replace(/[⚙️]/g, '').trim()}<ArrowUpRight className="w-4 h-4 ml-auto" /></button>}
    </nav>
  );
}
