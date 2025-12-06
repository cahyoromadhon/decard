import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { baseSepolia } from 'wagmi/chains';

export const config = getDefaultConfig({
    appName: 'Decard',
    projectId: 'DECARD_ID', // Ganti dengan ID asli dari cloud.walletconnect.com jika mau
    chains: [baseSepolia],
    ssr: true, // SSR = Server Side Rendering Support
})