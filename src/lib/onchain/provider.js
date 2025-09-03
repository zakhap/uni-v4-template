import { createPublicClient, http } from "viem";
import { sepolia } from "viem/chains";
import {
  getWalletClient as getViemWalletClient,
  getConnections,
  getAccount,
} from "@wagmi/core";
import { config } from "../../wagmi";


export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(process.env.NEXT_PUBLIC_RPC || 'https://eth-sepolia.g.alchemy.com/v2/g0r1SYyQzVqIv28OW67TTaMVGivvJ09Z'),
});

export async function getWalletClient() {
  const connections = getConnections(config);
  const client = await getViemWalletClient(config, {
    connector: connections[0]?.connector,
  });

  return client;
}

export function isConnected() {
  return getAccount().isConnected;
}
