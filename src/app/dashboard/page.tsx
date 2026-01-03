'use client';

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut } from 'lucide-react';
import { useEffect } from 'react';

// This is a placeholder for a protected route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}


export default function DashboardPage() {
  const [isNavHovered, setIsNavHovered] = useState(false);
  const { user, logout, loading } = useAuth();

  return (
    <ProtectedRoute>
      <div className="bg-background min-h-screen flex flex-col">
        <Header onHoverChange={setIsNavHovered} />
        <main className={`flex-grow pt-32 pb-16 transition-all duration-300 ${isNavHovered ? 'blur-md' : ''}`}>
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-headline">Welcome, {user?.displayName || 'Guest'}</h1>
              <Button variant="outline" onClick={logout} disabled={loading}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="glassmorphism">
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Here are your most recent orders.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Placeholder content */}
                    <div className="border rounded-lg p-4 text-center">
                      <p className="text-muted-foreground">You have no recent orders.</p>
                      <Button variant="link" asChild><a href="/#menu">Start an order</a></Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="glassmorphism">
                  <CardHeader>
                    <CardTitle>Account Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <h4 className="font-semibold text-sm">Name</h4>
                      <p className="text-muted-foreground">{user?.displayName}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Email</h4>
                      <p className="text-muted-foreground">{user?.email}</p>
                    </div>
                    <Button variant="outline" className="mt-4 w-full">Edit Profile</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
