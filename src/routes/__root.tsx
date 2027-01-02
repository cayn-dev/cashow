import { useEffect, useState, type ReactNode } from "react";
import { createRootRouteWithContext, HeadContent, Outlet, Scripts, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/hooks/useAuth";
import { LanguageProvider } from "@/hooks/useLanguage";
import { useSettings } from "@/hooks/useSettings";
import { UpdatePrompt } from "@/components/UpdatePrompt";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import appCss from "../styles.css?url";
function AppTheme() { useSettings(); return null; }
// Cashow rehydrates local preferences and guest data only in the browser.
function RootComponent() {
 const { queryClient } = Route.useRouteContext();
 const [ready,setReady] = useState(false);
 useEffect(() => {
  const invite = new URLSearchParams(window.location.search).get('invite');
  if(invite) sessionStorage.setItem('pendingInvite',invite);
  setReady(true);
 },[]);
 return <QueryClientProvider client={queryClient}><HelmetProvider><TooltipProvider>{ready ? <AuthProvider><LanguageProvider><AppTheme/><Toaster/><Sonner/><UpdatePrompt/><Outlet/></LanguageProvider></AuthProvider> : <div role="status" aria-label="Caricamento Cashow" className="min-h-screen bg-background" />}</TooltipProvider></HelmetProvider></QueryClientProvider>;
}
function RootShell({children}:{children:ReactNode}) { return <html lang="it" className="dark-theme" suppressHydrationWarning><head><HeadContent/></head><body>{children}<Scripts/></body></html>; }
function RootError({error,reset}:ErrorComponentProps) {
 const router=useRouter();
 useEffect(()=>{ console.error(error);reportLovableError(error,{boundary:"tanstack_root_error_component"}); },[error]);
 return <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-4"><h1>This page didn't load</h1><button className="bg-primary text-primary-foreground rounded-full px-5 py-3" onClick={()=>{void router.invalidate();reset();}}>Try again</button><Link to="/">Go home</Link></main>;
}
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({ head: () => ({"meta": [{"charSet": "utf-8"}, {"name": "viewport", "content": "width=device-width, initial-scale=1"}, {"title": "Cashow — Personal Financial Management"}, {"name": "description", "content": "Cashow is the free app to manage personal finances: track expenses, check savings and analyze income and expenses."}, {"name": "keywords", "content": "gestione finanziaria, traccia spese, risparmio, budget personale, finanza personale, app finanze, expense tracker, money management"}, {"name": "author", "content": "CashowJF"}, {"name": "robots", "content": "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"}, {"property": "og:type", "content": "website"}, {"property": "og:url", "content": "https://cashowjf.lovable.app/"}, {"property": "og:image", "content": "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bb350f33-4f51-43e4-8040-a74129c33009"}, {"property": "og:image:width", "content": "1200"}, {"property": "og:image:height", "content": "630"}, {"property": "og:image:alt", "content": "Cashow - Dashboard di gestione finanziaria personale"}, {"property": "og:locale", "content": "it_IT"}, {"property": "og:locale:alternate", "content": "en_US"}, {"property": "og:site_name", "content": "Cashow"}, {"name": "twitter:card", "content": "summary_large_image"}, {"name": "twitter:url", "content": "https://cashowjf.lovable.app/"}, {"name": "twitter:image", "content": "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bb350f33-4f51-43e4-8040-a74129c33009"}, {"name": "twitter:image:alt", "content": "Cashow Dashboard"}, {"name": "theme-color", "content": "#000000"}, {"name": "apple-mobile-web-app-capable", "content": "yes"}, {"name": "apple-mobile-web-app-status-bar-style", "content": "black-translucent"}, {"name": "apple-mobile-web-app-title", "content": "Cashow"}, {"property": "og:title", "content": "Cashow — Personal Financial Management"}, {"name": "twitter:title", "content": "Cashow — Personal Financial Management"}, {"property": "og:description", "content": "Cashow is the free app to manage personal finances: track expenses, check savings and analyze income and expenses."}, {"name": "twitter:description", "content": "Cashow is the free app to manage personal finances: track expenses, check savings and analyze income and expenses."}], "links": [{"rel": "stylesheet", "href": appCss}, {"rel": "icon", "href": "/favicon.png", "type": "image/png"}, {"rel": "manifest", "href": "/manifest.json"}, {"rel": "apple-touch-icon", "href": "/apple-touch-icon.png"}, {"rel": "apple-touch-icon", "sizes": "180x180", "href": "/apple-touch-icon.png"}], "scripts": [{"type": "application/ld+json", "children": "\n    {\n      \"@context\": \"https://schema.org\",\n      \"@type\": \"WebApplication\",\n      \"name\": \"Cashow\",\n      \"url\": \"https://cashowjf.lovable.app\",\n      \"description\": \"App gratuita per la gestione delle finanze personali. Traccia spese, monitora risparmi e analizza entrate e uscite.\",\n      \"applicationCategory\": \"FinanceApplication\",\n      \"operatingSystem\": \"Web\",\n      \"offers\": {\n        \"@type\": \"Offer\",\n        \"price\": \"0\",\n        \"priceCurrency\": \"EUR\"\n      },\n      \"featureList\": [\n        \"Tracciamento spese\",\n        \"Obiettivi di risparmio\",\n        \"Grafici e analisi\",\n        \"Notifiche push\",\n        \"AI assistente finanziario\",\n        \"Multi-lingua\"\n      ],\n      \"inLanguage\": [\"it\", \"en\", \"es\", \"fr\", \"de\"]\n    }\n    "}]}), shellComponent:RootShell, component:RootComponent,notFoundComponent:NotFound,errorComponent:RootError });
