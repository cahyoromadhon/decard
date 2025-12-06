'use client';

import { useState, type ChangeEvent } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  Terminal,
  Code2,
  Github,
  Sparkles,
  Loader2,
  ExternalLink,
} from "lucide-react";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { parseAbi } from "viem";

type CardData = {
  name: string;
  role: string;
  github: string;
  skills: string;
};

const CONTRACT_ADDRESS = "0x78722237976C87756779A9523C6E5C8D44A68286";
const CONTRACT_ABI = parseAbi([
  "function mintCard(string name, string role, string skills) public",
]);

export default function Home() {
  const [data, setData] = useState<CardData>({
    name: "Cahyo",
    role: "Web3 Developer",
    github: "cahyoromadhon",
    skills: "React, TypeScript, Next.js, Solidity",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const { isConnected } = useAccount();
  const {
    data: hash,
    writeContract,
    isPending,
  } = useWriteContract();
  const {
    isLoading: isConfirming,
    isSuccess,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const handleMint = () => {
    if (!isConnected || isPending || isConfirming) return;

    writeContract({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: "mintCard",
      args: [data.name, data.role, data.skills],
    });
  };

  const skillList = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s);

  const githubUrl = data.github ? `https://github.com/${data.github}` : "";
  const explorerUrl = hash
    ? `https://sepolia.basescan.org/tx/${hash}`
    : "";

  const renderMintStatus = () => {
    if (!isConnected) {
      return "Connect your wallet to mint this card on Base Sepolia.";
    }
    if (isPending) {
      return "Confirm this transaction in your wallet…";
    }
    if (isConfirming) {
      return "Transaction sent. Waiting for confirmation on Base Sepolia…";
    }
    if (isSuccess) {
      return "Your developer card has been minted on Base Sepolia.";
    }
    return "Ready to mint your developer card on Base Sepolia.";
  };

  const mintButtonLabel = !isConnected
    ? "Connect wallet first"
    : isPending
    ? "Confirm in wallet"
    : isConfirming
    ? "Minting…"
    : isSuccess
    ? "Minted"
    : "Mint developer card";

  const isMintDisabled =
    !isConnected || isPending || isConfirming || isSuccess;

  return (
    <main className="h-screen w-full bg-linear-to-b from-neutral-950 via-neutral-950/95 to-black text-white overflow-hidden">
      <div className="h-full max-w-6xl mx-auto px-4 flex flex-col justify-center">
        {/* Header */}
        <header className="mb-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-blue-400/80 justify-center lg:justify-start mb-1.5">
            <span className="h-px w-8 bg-blue-500/50 rounded-full" />
            <span>ON-CHAIN DEVELOPER CARD</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">
            Craft your{" "}
            <span className="bg-linear-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              Web3 Developer Identity
            </span>
          </h1>
          <p className="mt-1 text-xs lg:text-sm text-neutral-400 max-w-xl mx-auto lg:mx-0">
            Customize your developer card, connect your wallet, and mint it as a
            verifiable on-chain identity powered by Base Sepolia.
          </p>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left: Form + Connect */}
          <section className="flex">
            <div className="bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-5 lg:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur flex flex-col w-full">
              <h2 className="text-sm lg:text-base font-semibold mb-4 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <Terminal className="w-4 h-4 text-blue-400" />
                </span>
                <span>Edit Developer Profile</span>
              </h2>

              <div className="space-y-3 text-sm flex-1">
                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-neutral-400">
                    Display Name
                  </label>
                  <input
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    className="w-full bg-neutral-950 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm placeholder:text-neutral-600 focus:ring-2 focus:ring-blue-600/70 focus:border-blue-600/70 outline-none transition"
                    placeholder="Ex: John Doe"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-neutral-400">
                    Role / Job Title
                  </label>
                  <input
                    name="role"
                    value={data.role}
                    onChange={handleChange}
                    className="w-full bg-neutral-950 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm placeholder:text-neutral-600 focus:ring-2 focus:ring-blue-600/70 focus:border-blue-600/70 outline-none transition"
                    placeholder="Ex: Frontend Engineer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-neutral-400">
                    GitHub Username
                  </label>
                  <div className="relative">
                    <Github className="absolute left-3 top-2.5 w-4 h-4 text-neutral-500" />
                    <input
                      name="github"
                      value={data.github}
                      onChange={handleChange}
                      className="w-full bg-neutral-950 border border-neutral-800/80 rounded-lg pl-9 pr-3.5 py-2 text-sm placeholder:text-neutral-600 focus:ring-2 focus:ring-blue-600/70 focus:border-blue-600/70 outline-none transition"
                      placeholder="Ex: vitalik"
                    />
                  </div>
                  <p className="text-[10px] text-neutral-500">
                    Displayed as{" "}
                    <span className="font-mono text-neutral-300">
                      github.com/{data.github || "username"}
                    </span>
                    .
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-neutral-400">
                    Core Skills (comma separated)
                  </label>
                  <input
                    name="skills"
                    value={data.skills}
                    onChange={handleChange}
                    className="w-full bg-neutral-950 border border-neutral-800/80 rounded-lg px-3.5 py-2 text-sm placeholder:text-neutral-600 focus:ring-2 focus:ring-blue-600/70 focus:border-blue-600/70 outline-none transition"
                    placeholder="Ex: React, Solidity, TypeScript"
                  />
                  <p className="text-[10px] text-neutral-500">
                    Shown as tags on your developer card.
                  </p>
                </div>
              </div>

              {/* Connect wallet only (tanpa tombol mint di sini) */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-3 text-[10px] text-neutral-500">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/40">
                    <Sparkles className="w-3 h-3 text-blue-400" />
                  </span>
                  <span className="hidden sm:inline">
                    Connect your wallet on <span className="text-blue-300">Base Sepolia</span>.
                  </span>
                  <span className="sm:hidden">Connect wallet to mint.</span>
                </div>
                <ConnectButton />
              </div>
            </div>
          </section>

          {/* Right: Live Preview + Mint button */}
          <section className="flex">
            <div className="bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-5 lg:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur flex flex-col w-full">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-xs font-medium text-neutral-400">
                  Live Developer Card Preview
                </div>
                <div className="text-[10px] text-neutral-500 font-mono">
                  1.58:1 • 960×608
                </div>
              </div>

              {/* Preview card */}
              <div className="flex-1 flex items-center justify-center">
                <div className="group relative w-full max-w-[540px] aspect-[1.58/1]">
                  <div className="absolute -inset-1 bg-linear-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-2xl blur-2xl opacity-30 group-hover:opacity-60 transition duration-700" />

                  <div className="relative w-full h-full bg-linear-to-br from-neutral-950 via-neutral-950 to-neutral-900 rounded-2xl border border-neutral-800/80 p-6 lg:p-7 flex flex-col justify-between overflow-hidden transform-gpu group-hover:-translate-y-1 group-hover:rotate-[0.75deg] transition duration-500 ease-out shadow-[0_25px_60px_rgba(0,0,0,0.75)]">
                    <div className="pointer-events-none">
                      <div className="absolute -top-16 -right-10 w-52 h-52 bg-blue-700/20 rounded-full blur-3xl" />
                      <div className="absolute -bottom-16 -left-10 w-60 h-60 bg-purple-700/20 rounded-full blur-3xl" />
                      <div className="absolute inset-x-8 top-1/2 h-px bg-linear-to-r from-transparent via-neutral-700/40 to-transparent opacity-60" />
                    </div>

                    <div className="relative z-10 flex justify-between items-start">
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-neutral-900/80 border border-neutral-700/70">
                          <Code2 className="w-4 h-4 text-blue-400" />
                          <span className="font-mono text-[9px] tracking-[0.18em] text-blue-300/80">
                            DEV_ID
                          </span>
                        </div>
                        <h2 className="text-xl lg:text-2xl font-semibold tracking-tight">
                          {data.name || "Anonymous"}
                        </h2>
                        <p className="text-[11px] font-mono text-neutral-400">
                          {data.role || "Explorer"}
                        </p>
                      </div>

                      <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-lg bg-neutral-100 p-1.5 flex items-center justify-center shadow-inner">
                        <div className="w-full h-full rounded-md bg-neutral-900 flex items-center justify-center border border-neutral-700/80">
                          <Sparkles className="w-6 h-6 lg:w-7 lg:h-7 text-neutral-50" />
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between gap-4 text-[10px] text-neutral-400 font-mono">
                        <div className="flex items-center gap-2 truncate">
                          <Github className="w-3.5 h-3.5 text-neutral-400" />
                          {githubUrl ? (
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="truncate hover:text-neutral-200 transition"
                            >
                              github.com/{data.github}
                            </a>
                          ) : (
                            <span className="truncate text-neutral-500">
                              github.com/username
                            </span>
                          )}
                        </div>
                        <span className="px-2 py-0.5 rounded-full border border-neutral-700/70 bg-neutral-900/70 text-[9px] uppercase tracking-[0.16em]">
                          Web3 Dev Card
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {skillList.length > 0 ? (
                          skillList.map((skill, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-full bg-neutral-900/80 border border-neutral-700/80 text-[10px] text-neutral-200 font-medium"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-neutral-500">
                            Add your skills to see them here.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mint CTA di bawah preview */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex flex-col items-center gap-2 text-center">
                <p className="text-[10px] text-neutral-500 max-w-xs">
                  {renderMintStatus()}
                </p>

                <button
                  onClick={handleMint}
                  disabled={isMintDisabled}
                  className="
                    inline-flex items-center justify-center gap-2
                    px-5 py-2.5
                    rounded-lg
                    bg-neutral-900
                    border border-neutral-700
                    text-xs font-medium text-neutral-100
                    hover:bg-neutral-800 hover:border-neutral-600
                    disabled:bg-neutral-950 disabled:text-neutral-500 disabled:border-neutral-800
                    transition
                  "
                >
                  {(isPending || isConfirming) && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  )}
                  <span>{mintButtonLabel}</span>
                </button>

                {hash && (
                  <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-neutral-500">
                    <span className="font-mono truncate max-w-[220px]">
                      Tx: {String(hash).slice(0, 6)}…{String(hash).slice(-4)}
                    </span>
                    {explorerUrl && (
                      <a
                        href={explorerUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-neutral-300 transition"
                      >
                        <ExternalLink className="w-3 h-3" />
                        View on BaseScan
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}