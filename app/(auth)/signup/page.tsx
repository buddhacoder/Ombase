'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { Logo } from '@/components/logo';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Signup with', email, password, fullName);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 font-sans">
      <div className="mb-8">
        <Link href="/">
          <Logo iconClassName="w-12 h-12" />
        </Link>
      </div>
      <Card className="w-full max-w-md border-stone/10 bg-graphite/40 backdrop-blur-sm shadow-hover">
        <CardHeader className="space-y-2 text-center pb-8">
          <CardTitle className="text-4xl font-serif text-ash">Join Ombase</CardTitle>
          <CardDescription className="text-ash/60">
            Secure your invite for the private beta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="full-name" className="text-ash/80 uppercase tracking-widest text-[10px] font-bold ml-1">Full Name</Label>
              <Input
                id="full-name"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="bg-graphite/60 border-stone/20 focus:border-gold"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="email" className="text-ash/80 uppercase tracking-widest text-[10px] font-bold ml-1">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="investor@ombase.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-graphite/60 border-stone/20 focus:border-gold"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="password" className="text-ash/80 uppercase tracking-widest text-[10px] font-bold ml-1">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-graphite/60 border-stone/20 focus:border-gold"
              />
            </div>
            <Button type="submit" variant="brand" className="w-full h-12 text-lg">
              Create Account
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 text-center text-sm pt-4 border-t border-stone/10 mt-4">
          <div className="text-ash/60">
            Already have an account?{' '}
            <Link href="/login" className="text-gold hover:underline underline-offset-4 font-semibold">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
