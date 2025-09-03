import { publicClient } from "./provider";
import { ERC20_ABI } from "../uniswap-v4";

// Debug function to check if contract exists
export async function checkContractExists(contractAddress) {
  try {
    const bytecode = await publicClient.getBytecode({
      address: contractAddress,
    });
    console.log(`Contract ${contractAddress} bytecode:`, bytecode ? 'EXISTS' : 'NO CODE');
    return !!bytecode;
  } catch (error) {
    console.error(`Error checking contract existence for ${contractAddress}:`, error);
    return false;
  }
}

// Test basic ERC20 functions
export async function testBasicERC20Functions(tokenAddress) {
  console.log(`Testing basic ERC20 functions for ${tokenAddress}`);
  
  const results = {};
  
  // Test name()
  try {
    const name = await publicClient.readContract({
      address: tokenAddress,
      abi: ERC20_ABI,
      functionName: "name",
    });
    results.name = name;
    console.log(`Token name: ${name}`);
  } catch (error) {
    results.name = null;
    console.error('Failed to get token name:', error.message);
  }

  // Test symbol()
  try {
    const symbol = await publicClient.readContract({
      address: tokenAddress,
      abi: ERC20_ABI,
      functionName: "symbol",
    });
    results.symbol = symbol;
    console.log(`Token symbol: ${symbol}`);
  } catch (error) {
    results.symbol = null;
    console.error('Failed to get token symbol:', error.message);
  }

  return results;
}

export async function getTokenBalance(tokenAddress, userAddress) {
  try {
    // Test network connectivity first
    const networkOk = await testNetworkConnectivity();
    if (!networkOk) {
      console.error('Network connectivity failed');
      return 0;
    }

    // Check if contract exists
    const contractExists = await checkContractExists(tokenAddress);
    if (!contractExists) {
      console.error(`Contract ${tokenAddress} does not exist or has no code`);
      return 0;
    }

    // Test basic ERC20 functions first
    await testBasicERC20Functions(tokenAddress);
    
    console.log(`Attempting to read token balance for ${tokenAddress}`);
    
    const balance = await publicClient.readContract({
      address: tokenAddress,
      abi: ERC20_ABI,
      functionName: "balanceOf",
      args: [userAddress],
    });

    console.log(`Successfully got balance for ${tokenAddress}:`, balance.toString());
    return balance;
  } catch (error) {
    console.error(`Error getting balance for token ${tokenAddress}:`, error);
    console.error('Full error details:', {
      message: error.message,
      code: error.code,
      details: error.details,
      cause: error.cause
    });
    return 0;
  }
}

// Network connectivity test
export async function testNetworkConnectivity() {
  try {
    const blockNumber = await publicClient.getBlockNumber();
    console.log(`Network connectivity test successful. Current block: ${blockNumber}`);
    return true;
  } catch (error) {
    console.error('Network connectivity test failed:', error);
    return false;
  }
}

export async function getEthBalance(userAddress) {
  try {
    const balance = await publicClient.getBalance({
      address: userAddress,
    });

    return balance;
  } catch (error) {
    console.error(`Error getting ETH balance for address ${userAddress}:`, error);
    return 0n;
  }
}

// Removed isNFTHolder function - not needed for ETH/USDC demo

