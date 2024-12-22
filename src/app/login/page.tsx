import { Button } from "@/atoms/button";
import { Input } from "@/atoms/input";
import { Label } from "@/atoms/label";
import Image from "next/image";
import React from "react";

const LoginPage = () => {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Left Section */}
      <div className="flex flex-1 flex-col  items-center justify-center bg-green-50 md:p-12">
        <h1 className="mb-4 text-3xl font-semibold text-green-700 md:mb-6 md:text-4xl">
          Welcome to <span className="font-bold">GB Bazaar</span>
        </h1>
        <form className="w-full max-w-xs md:max-w-sm">
          <div className="mb-4">
            <Label htmlFor="username">Username:</Label>
            <Input id="username" type="text" required />
          </div>
          <div className="mb-6">
            <Label htmlFor="password">Password:</Label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full rounded-sm font-semibold">
            Login
          </Button>
        </form>
        <p className="mt-4 text-sm text-green-700">
          Don&apos;t have an account?{" "}
          <a href="#" className="text-green-500 underline hover:text-green-600">
            Register
          </a>
        </p>
      </div>

      {/* Right Section */}
      <div className="relative hidden flex-1 bg-green-300 md:block">
        <div className="absolute -left-40 bottom-16">
          {/* Insert your 3D graphic image */}
          <Image
            src="/laptop-illustration.svg"
            alt="3D Illustration"
            width={500}
            height={500}
            className="h-auto w-[70%]"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
