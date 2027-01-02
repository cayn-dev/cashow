import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "@/lib/router-compat";
import { Loader2 } from "lucide-react";
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
   const { isAuthenticated, loading, isGuest } = useAuth();
   
   if (loading) {
     return (
       <div className="min-h-screen bg-background flex items-center justify-center">
         <Loader2 className="w-8 h-8 animate-spin text-primary" />
       </div>
     );
   }
   
   if (!isAuthenticated && !isGuest) {
     return <Navigate to="/welcome" replace />;
   }
   
   return <>{children}</>;
 }