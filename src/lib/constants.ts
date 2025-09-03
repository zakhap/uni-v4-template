// Uniswap V4 Constants for Sepolia
export const UNIVERSAL_ROUTER_ADDRESS = '0x3A9D48AB9751398BbFa63ad67599Bb04e4BdF98b';
export const PERMIT2_ADDRESS = '0x000000000022D473030F116dDEE9F6B43aC78BA3';
export const V4_QUOTER_ADDRESS = '0x61b3f2011a92d183c7dbadbda940a7555ccf9227';
export const POOL_MANAGER_ADDRESS = '0xE03A1074c86CFeDd5C142C4F04F1a1536e203543';
export const STATE_VIEW_ADDRESS = '0xe1dd9c3fa50edb962e442f60dfbc432e24537e4c';

// Token Contracts
export const TEMPLE_ADDRESS = '0x6cF1eafAD433b07B74A036438fD56538f38581C3';

// Pool Configuration
export const POOL_FEE = 3000;

// Uniswap V4 Constants
export const V4_SWAP = 0x10;
export const PERMIT2_PERMIT = 0x0a;

export const Actions = {
  // Swapping
  SWAP_EXACT_IN_SINGLE: 0x06,
  SETTLE_ALL: 0x0c,
  TAKE_ALL: 0x0f,
} as const;

