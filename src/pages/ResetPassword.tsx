import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GlassCard } from '@/components/GlassCard';
import { Seo } from '@/components/Seo';

export default function ResetPassword() {
  const {t}=useLanguage();
  const {session,isRecovery,signOut}=useAuth();
  const [params]=useSearchParams();
  const reset=params.get('mode')==='reset';
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [confirm,setConfirm]=useState('');
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  const submit=async(e:React.FormEvent)=>{
    e.preventDefault();setBusy(true);setError('');
    try {
      if(reset) {
        if(!session || !isRecovery) throw new Error(t('recovery.invalid'));
        if(password.length<6 || password!==confirm) throw new Error(t('recovery.mismatch'));
        const {error}=await supabase.auth.updateUser({password}); if(error) throw error;
        await signOut();setMessage(t('recovery.updated'));
      } else {
        const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:`${window.location.origin}/reset-password?mode=reset`});
        if(error) throw error;setMessage(t('recovery.sent'));
      }
    } catch {setError(t(reset?'recovery.invalid':'recovery.error'));} finally {setBusy(false);}
  };
  return <main className="min-h-dvh bg-background text-foreground grid place-items-center px-4 py-10"><div className="w-full max-w-md space-y-6">
    <Seo title={`${t('recovery.title')} — Cashow`} description={t('recovery.desc')} path="/reset-password" />
    <Link className="text-sm text-muted-foreground underline" to="/auth?tab=login">{t('landing.login')}</Link>
    <h1 className="text-3xl font-semibold tracking-tight">{t('recovery.title')}</h1><p className="text-muted-foreground">{t('recovery.desc')}</p>
    <GlassCard>{message?<p role="status">{message}</p>:<form onSubmit={submit} className="space-y-4">
      {reset?<><Label htmlFor="new-password">{t('recovery.newPassword')}</Label><Input id="new-password" type="password" autoComplete="new-password" minLength={6} required value={password} onChange={e=>setPassword(e.target.value)} /><Label htmlFor="confirm-password">{t('recovery.confirm')}</Label><Input id="confirm-password" type="password" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)} /></>:<><Label htmlFor="recovery-email">{t('auth.email')}</Label><Input id="recovery-email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} /></>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button className="w-full" disabled={busy || (reset && !session)}>{busy?t('loading.data'):t(reset?'recovery.save':'recovery.send')}</Button>
    </form>}</GlassCard>
  </div></main>;
}
