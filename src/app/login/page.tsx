"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { writeSession } from "@/lib/auth/session";

export default function LoginPage() {
  const allowedEmail = "testuser@unilever.com";
  const allowedPassword = "password123";

  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Enter username and password to continue.");
      return;
    }

    if (username.trim().toLowerCase() !== allowedEmail || password !== allowedPassword) {
      setError("Invalid credentials. Use the provided test account.");
      return;
    }

    writeSession({
      username: username.trim(),
      rememberMe,
      loggedInAt: new Date().toISOString(),
    });

    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="flex h-14 items-center justify-between bg-[#0056b8] px-7 text-white">
        <div className="flex items-center gap-4">
          <p className="text-[42px] leading-none font-black">IMD</p>
          <span className="h-6 w-px bg-white/40" />
          <p className="text-[35px] leading-none font-semibold">Accelerator Tool (Demo)</p>
        </div>
        <p className="text-sm opacity-90">Help</p>
      </header>

      <div className="grid min-h-[calc(100vh-56px)] grid-cols-1 lg:grid-cols-[1fr_1fr]">
        <div className="relative hidden lg:block">
          <Image src="/login-side.png" alt="Login background" fill className="object-cover" priority />
        </div>

        <div className="flex items-center justify-center bg-[#f3f3f3] px-8 py-10">
          <div className="w-full max-w-[470px]">
            <div className="mb-10 text-center">
              <Image
                src="/unilever-logged-out.png"
                alt="Unilever logo"
                width={218}
                height={260}
                className="mx-auto h-auto w-[180px]"
                priority
              />
            </div>

            <form className="space-y-5 px-2" onSubmit={handleSubmit}>
            <div className="space-y-2.5">
              <label htmlFor="username" className="text-sm text-slate-700">
                Username
              </label>
              <Input
                id="username"
                placeholder="Enter your username"
                className="h-11 rounded-none border-[#d4d4d4] bg-[#f3f3f3]"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className="space-y-2.5">
              <label htmlFor="password" className="text-sm text-slate-700">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="h-11 rounded-none border-[#d4d4d4] bg-[#f3f3f3]"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <Checkbox
                  checked={rememberMe}
                  onCheckedChange={(value) => setRememberMe(Boolean(value))}
                />
                Remember me
              </label>
              <button type="button" className="text-[#0b5cbc] hover:underline">
                Forgot password?
              </button>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="pt-2 text-center">
              <Button type="submit" className="min-w-28 rounded-none bg-[#0b5cbc] px-8 hover:bg-[#084793]">
                Log in
              </Button>
              <p className="mt-4 text-sm text-slate-600">
                Don&apos;t have an account? <span className="text-[#0b5cbc]">Sign up now</span>
              </p>
            </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
