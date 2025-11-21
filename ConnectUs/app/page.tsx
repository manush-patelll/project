"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { UserButton } from "@clerk/nextjs";
import { Github } from "@/app/icons";
import { motion } from "framer-motion"; // ✅ correct

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-50 to-gray-200 dark:from-[#1e1f22] dark:to-[#2b2c31] text-gray-900 dark:text-white">
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-white/60 dark:bg-[#1e1f22]/60 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between py-4 px-5 sm:px-6 lg:px-8">
          <Link
            href="#"
            className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ConnectUs
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <UserButton />
            <ModeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 flex justify-center items-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-10 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Join the{" "}
            <span className="text-blue-600 dark:text-blue-400">playground</span>{" "}
            🛝
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl px-2">
            <Link href="/setup">
              <Button className="h-14 w-full text-lg font-semibold rounded-2xl shadow-lg hover:scale-[1.03] transition">
                🚀 Spin up a server
              </Button>
            </Link>
            <Link href="/whiteboard">
              <Button className="h-14 w-full text-lg font-semibold rounded-2xl shadow-lg bg-purple-600 hover:bg-purple-700 hover:scale-[1.03] transition">
                ✏️ Begin Doodling
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>

      <footer className="py-5 border-t border-gray-300 dark:border-gray-700 bg-white/40 dark:bg-[#1e1f22]/40 backdrop-blur-lg">
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 max-w-6xl mx-auto gap-4">
          <p className="text-sm font-medium opacity-80">
            &copy; 2025 ConnectUs. All rights reserved.
          </p>
          {/* <Link
            href="https://github.com/manush-patelll"
            target="_blank"
            className="flex items-center gap-2 text-md font-semibold hover:opacity-70 transition"
          >
            <Github />
            View on GitHub
          </Link> */}
        </div>
      </footer>
    </div>
  );
}
