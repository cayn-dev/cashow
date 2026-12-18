import { motion, useReducedMotion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage, LANGUAGES } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowRight, BarChart3, Bot, PiggyBank, Shield, Bell, Languages, UtensilsCrossed, Briefcase, ShoppingCart } from 'lucide-react';
import { Seo } from '@/components/Seo';

const previews: Record<string, string[]> = {
  it: ['Pizzeria Da Mario', 'Stipendio', 'Supermercato'], en: ["Mario’s Pizzeria", 'Salary', 'Supermarket'],
  es: ['Pizzería Da Mario', 'Salario', 'Supermercado'], fr: ['Pizzeria Da Mario', 'Salaire', 'Supermarché'], de: ['Pizzeria Da Mario', 'Gehalt', 'Supermarkt'],
};

export default function Landing() {
  const navigate = useNavigate();
  const { enterGuestMode } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const reduced = useReducedMotion();
  const reveal = { initial: { opacity: 0, y: reduced ? 0 : 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: reduced ? 0 : 0.6 } };
  const sample = previews[language] || previews.en;
  const icons = [BarChart3, PiggyBank, Bell, Bot, Shield, Languages];
  return (
    <div className="cashow-landing min-h-screen bg-background text-foreground overflow-x-hidden">
      <Seo title="Cashow — La tua finanza, con chiarezza" description="Gestisci spese, entrate e obiettivi con Cashow. Un modo semplice per vedere il tuo denaro con chiarezza." path="/welcome" image="/welcome-cover.png" />
      <nav className="max-w-[1240px] mx-auto px-5 sm:px-8 h-24 flex items-center justify-between gap-4">
        <span className="font-semibold text-2xl tracking-[-0.06em]">cashow.</span>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-border p-1 mr-2">
            {LANGUAGES.map(lang => <button key={lang.code} aria-label={lang.name} onClick={() => setLanguage(lang.code)} className={`rounded-full px-1.5 sm:px-2 py-1.5 text-xs transition-colors ${language === lang.code ? 'bg-accent text-foreground' : 'text-muted-foreground'}`}>{lang.code.toUpperCase()}</button>)}
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/auth')}>{t('landing.login')}<ArrowUpRight className="w-4 h-4" /></Button>
        </div>
      </nav>
      <main>
        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 lg:pt-20 pb-20">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            <motion.div {...reveal}>
              <span className="inline-flex items-center gap-2 text-xs text-muted-foreground mb-7 border border-border rounded-full px-3 py-1.5"><span className="w-1.5 h-1.5 rounded-full bg-success" />{t('landing.badge')}</span>
              <h1 className="text-[clamp(2.8rem,5.8vw,5rem)] leading-[1.04] tracking-[-0.06em] font-medium">{t('landing.heroTitle')}<br /><span className="landing-highlight">{t('landing.heroHighlight')}</span></h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md mt-7 mb-8">{t('landing.heroDesc')}</p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate('/auth')}>{t('landing.createAccount')}<ArrowUpRight className="w-4 h-4" /></Button>
                <Button size="lg" variant="outline" onClick={() => { enterGuestMode(); navigate('/', { replace: true }); }}>{t('landing.tryWithout')}</Button>
              </div>
              <p className="mt-8 text-xs text-muted-foreground flex gap-2 items-center"><Shield className="w-3.5 h-3.5" />{t('landing.feat5Title')}<span className="mx-1">·</span>{t('landing.statLangs')}: 5</p>
            </motion.div>
            <motion.div {...reveal} transition={{ duration: reduced ? 0 : 0.7, delay: 0.15 }} className="landing-preview relative">
              <div className="preview-topline flex justify-between items-center text-xs text-muted-foreground mb-5"><span>cashow / {t('nav.dashboard')}</span><ArrowUpRight className="w-4 h-4" /></div>
              <div className="balance-card p-7 sm:p-8 relative overflow-hidden">
                <div className="balance-orbit" aria-hidden="true"><span /><span /><span /></div>
                <div className="relative z-10"><p className="text-xs text-muted-foreground mb-5">{t('dashboard.monthlyBalance')}</p><p className="text-5xl sm:text-6xl tracking-[-0.06em] font-medium tabular-nums">€2.840<span className="text-muted-foreground text-3xl">,50</span></p><div className="flex gap-6 mt-8 text-xs"><div><p className="text-muted-foreground mb-2">{t('transactions.income')}</p><p className="text-success font-medium">+ €3.250,00</p></div><div className="border-l border-border pl-6"><p className="text-muted-foreground mb-2">{t('transactions.expense')}</p><p className="text-destructive font-medium">− €409,50</p></div></div></div>
              </div>
              <div className="mt-5 px-1"><div className="flex justify-between items-center mb-4"><h2 className="text-sm font-medium">{t('dashboard.recentTransactions')}</h2><span className="text-muted-foreground text-xs">↗</span></div>
                {[UtensilsCrossed, Briefcase, ShoppingCart].map((Icon, i) => <motion.div key={i} {...reveal} transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.1 }} className="flex items-center gap-3 py-3 border-t border-border"><span className="bg-muted rounded-2xl p-3"><Icon className="w-4 h-4 text-muted-foreground" /></span><span className="flex-1 text-sm">{sample[i]}</span><span className={`text-sm font-medium tabular-nums ${i === 1 ? 'text-success' : 'text-destructive'}`}>{['− €18,00', '+ €1.950,00', '− €64,30'][i]}</span></motion.div>)}
              </div>
            </motion.div>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 border-t border-border">
          <motion.div {...reveal} className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10"><h2 className="text-3xl sm:text-4xl tracking-tight max-w-md">{t('landing.featuresTitle')}</h2><p className="text-sm text-muted-foreground max-w-sm leading-relaxed">{t('landing.featuresDesc')}</p></motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{icons.map((Icon, i) => <motion.article key={i} {...reveal} transition={{ duration: 0.5, delay: reduced ? 0 : (i % 3) * 0.08 }} className="feature-tile p-6 sm:p-7 rounded-3xl border border-border"><div className="flex justify-between items-start mb-8"><Icon className="w-5 h-5 text-muted-foreground" /><span className="text-xs text-muted-foreground tabular-nums">0{i + 1}</span></div><h3 className="text-lg mb-2">{t(`landing.feat${i + 1}Title`)}</h3><p className="text-sm text-muted-foreground leading-relaxed">{t(`landing.feat${i + 1}Desc`)}</p></motion.article>)}</div>
        </section>
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20"><motion.div {...reveal} className="landing-cta rounded-[2rem] bg-muted border border-border p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8"><div><h2 className="text-3xl tracking-tight max-w-lg">{t('landing.ctaTitle')}</h2><p className="mt-4 text-muted-foreground text-sm max-w-lg">{t('landing.ctaDesc')}</p></div><Button size="lg" onClick={() => navigate('/auth')}>{t('landing.ctaButton')}<ArrowRight className="w-4 h-4" /></Button></motion.div></section>
      </main>
      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-border flex flex-wrap justify-between gap-4 text-xs text-muted-foreground"><span>© 2026 Cashow · Made by Jacopo Ferrieri</span><div className="flex gap-5"><Link to="/privacy">{t('landing.privacy')}</Link><Link to="/auth">{t('landing.login')}</Link></div></footer>
    </div>
  );
}
