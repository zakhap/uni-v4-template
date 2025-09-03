import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';

// Configure Sepolia chain with Alchemy RPC
const sepoliaChain = {
  ...sepolia,
  rpcUrls: {
    ...sepolia.rpcUrls,
    default: {
      http: [process.env.NEXT_PUBLIC_RPC || 'https://eth-sepolia.g.alchemy.com/v2/g0r1SYyQzVqIv28OW67TTaMVGivvJ09Z']
    },
    public: {
      http: [process.env.NEXT_PUBLIC_RPC || 'https://eth-sepolia.g.alchemy.com/v2/g0r1SYyQzVqIv28OW67TTaMVGivvJ09Z']
    }
  }
};

export const config = getDefaultConfig({
  appName: 'TEMPLE DEMO',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_ID || '',
  chains: [sepoliaChain],
  ssr: true,
});
