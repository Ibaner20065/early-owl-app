'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AuthModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AuthModal({ isOpen, onOpenChange }: AuthModalProps) {
  const { login, signup, loading } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async (authAction: 'login' | 'signup') => {
    try {
      if (authAction === 'login') {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      toast({ title: 'Success!', description: `You have successfully ${authAction === 'login' ? 'logged in' : 'signed up'}.` });
      onOpenChange(false);
    } catch (error) {
      toast({ title: 'Authentication Error', description: 'Please check your credentials and try again.', variant: 'destructive' });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-background/80 backdrop-blur-lg border-0">
        <Tabs defaultValue="login" className="w-full">
          <DialogHeader>
            <TabsList className="grid w-full grid-cols-2 glassmorphism">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
          </DialogHeader>

          <TabsContent value="login">
            <div className="space-y-4 py-4">
              <DialogTitle className="font-headline text-2xl text-center">Welcome Back</DialogTitle>
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={loading} onClick={() => handleAuth('login')}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Login
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="signup">
            <div className="space-y-4 py-4">
              <DialogTitle className="font-headline text-2xl text-center">Create an Account</DialogTitle>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input id="signup-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input id="signup-password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={loading} onClick={() => handleAuth('signup')}>
                 {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign Up
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
