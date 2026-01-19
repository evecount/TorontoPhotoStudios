'use client';

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useAuth, useFirestore } from "@/firebase";
import { initiateEmailSignIn } from "@/firebase/non-blocking-login";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { doc, setDoc } from "firebase/firestore";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";


export default function LoginPage() {
    const auth = useAuth();
    const firestore = useFirestore();
    const router = useRouter();
    const { toast } = useToast();

    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [role, setRole] = useState('creator');

    const handleLogin = () => {
        initiateEmailSignIn(auth, loginEmail, loginPassword);
        router.push('/dashboard');
    };

    const handleSignup = async () => {
        if (!signupEmail || !signupPassword) {
            toast({
                variant: "destructive",
                title: "Error signing up.",
                description: "Please provide both email and password.",
            });
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, signupEmail, signupPassword);
            const user = userCredential.user;

            const userDocRef = doc(firestore, 'users', user.uid);
            const profileData = {
                id: user.uid,
                role: role,
                email: user.email,
                displayName: user.email?.split('@')[0] || 'New User',
                photoUrl: user.photoURL || '',
            };

            setDoc(userDocRef, profileData)
                .catch(async (serverError) => {
                    const permissionError = new FirestorePermissionError({
                        path: userDocRef.path,
                        operation: 'create',
                        requestResourceData: profileData,
                    });
                    errorEmitter.emit('permission-error', permissionError);
                    toast({
                        variant: "destructive",
                        title: "Uh oh! Something went wrong.",
                        description: "Could not save your user profile.",
                    });
                });

            toast({
                title: "Welcome aboard!",
                description: "Your account has been successfully created.",
            });
            router.push('/dashboard');
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Error signing up.",
                description: error.message,
            });
        }
    };


    return (
        <div className="container mx-auto py-20 flex justify-center">
        <Tabs defaultValue="login" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
            <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                Access your Toronto Photo Studios account.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" placeholder="m@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleLogin}>Login</Button>
            </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="signup">
            <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>
                Create your account to start collaborating.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>I am a...</Label>
                    <RadioGroup defaultValue="creator" value={role} onValueChange={setRole} className="flex space-x-4 pt-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="creator" id="creator" />
                            <Label htmlFor="creator">Creator</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="client" id="client" />
                            <Label htmlFor="client">Client</Label>
                        </div>
                    </RadioGroup>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input id="signup-email" type="email" placeholder="m@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input id="signup-password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)}/>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSignup}>Sign Up</Button>
            </CardFooter>
            </Card>
        </TabsContent>
        </Tabs>
        </div>
    )
}
