'use client';

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { config } from "../app/config";
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: React.ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider theme={darkTheme()}>
                    {children}
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    )
}

// Hal yang perlu kita lakukan adalah melakukan inisialisasi Query Client kedalam sebuah variabel
// Kemudian kita buat sebuah fungsi bernama Web3Provider dengan parameter children agar provider dapat mengembalikan komponen anaknya dalam kasus ini app/layout.tsx
// yang mengembalikan sebuah pola dalam membuat wallet provider
// WagmiProvider bertugas sebagai penghubung utama ke blockchain agar wallet status dapat terpantau sehingga menyelesaikan masalah ratusan kode yang tidak seharusnya kita tulis hanya untuk mendapatkan status koneksi wallet
// Kemudian didalamnya ada QueryClientProvider dari Tanstack yang berguna untuk mengelola cache data yang diterima dari blockchain karena pada dasarnya blockchain itu lama jadi ketika first transaction itu terjadi dan kita perlu transaction kedua, data akan langsung diambil dari cache dan ini menggurangi beban request ke blockchain bahkan metode ini sudah menjadi standar industri bahkan wajib digunakan dalam wagmi
// terakhir ada rainbowkit yang berguna untuk memberikan UI komponen pada wallet connection, that's it
// bungkus terakhir ada children agar komponen anak dapat dirender didalam provider semua itu