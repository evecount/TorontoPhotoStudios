'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-headline text-4xl font-bold">Your Dashboard</h1>
      <p className="text-lg text-muted-foreground mt-1">Welcome, {user.email}!</p>
      
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">You're all set to start hosting. Let's create your first listing.</p>
            <Button asChild>
                <Link href="/dashboard/listings/new">Create New Listing</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
