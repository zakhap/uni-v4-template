import React, { useState, useCallback } from "react";
import { formatEther, formatUnits } from "viem";
import { showSwapToast } from './Toasts';

// Import from the unified Uniswap V4 library
import { 
  useSwap, 
  useEthBalance, 
  useTokenBalance
} from "../lib/uniswap-v4";

import { TEMPLE_ADDRESS } from '../lib/constants';

const SwapComponent: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const [isBuying, setIsBuying] = useState(true);

  // Temporarily disable quotes due to hook incompatibility
  const quote = null;
  const isQuoting = false;

  const ethBalance = useEthBalance();
  const tokenBalance = useTokenBalance(TEMPLE_ADDRESS);

  const { executeSwap, isSwapping } = useSwap({
    onSwapStart: (params) => {
      showSwapToast({
        type: 'loading',
        amount: params.amountIn,
        symbol: "TEMPLE",
        message: `Swapping ${params.amountIn} ${params.isBuying ? 'ETH' : 'TEMPLE'}...`
      });
    },
    onSwapSuccess: (result) => {
      showSwapToast({
        type: isBuying ? 'buy' : 'sell',
        amount: inputValue,
        symbol: "TEMPLE",
        txHash: result.hash
      });
      setInputValue("");
    },
    onSwapError: (error) => {
      showSwapToast({
        type: 'error',
        message: `Failed to swap: ${error}`
      });
    }
  });

  // Use neutral colors
  const backgroundColor = '#3B82F6'; // blue-600
  const borderColor = '#2563EB'; // blue-700

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSwap = useCallback(async () => {
    console.log('handleSwap called with:', { inputValue, isBuying });
    
    if (!inputValue || Number(inputValue) <= 0) {
      console.log('Invalid input value, returning early');
      return;
    }

    // No quote available - using 0 minimum with high slippage tolerance
    const minAmountOut = BigInt(0);  // No minimum protection

    const swapParams = {
      tokenAddress: TEMPLE_ADDRESS as `0x${string}`,
      amountIn: inputValue,
      minAmountOut,
      isBuying,
      slippagePercent: 50  // High slippage tolerance without quotes
    };

    console.log('Swap params:', swapParams);

    showSwapToast({
      type: 'loading',
      message: 'Calculating gas needed...',
      duration: Infinity
    });

    showSwapToast({
      type: 'loading',
      message: 'Submitting transaction...',
      duration: Infinity
    });

    try {
      console.log('Calling executeSwap...');
      const result = await executeSwap(swapParams);
      console.log('Swap result:', result);
      
      if (!result.success) {
        console.error('Swap failed with error:', result.error);
      }
    } catch (error) {
      console.error('Swap error:', error);
    }
  }, [inputValue, isBuying, executeSwap]);

  // Get the current balance based on trade direction
  const currentBalance = isBuying ? ethBalance : tokenBalance;
  const balanceSymbol = isBuying ? "Ξ" : " TEMPLE";

  // Check if user has insufficient balance
  const hasInsufficientBalance = inputValue && Number(inputValue) > 0 && 
    Number(inputValue) > Number(currentBalance.formattedBalance);

  return (
    <div className="space-y-2 sm:space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{isBuying ? "Buy" : "Sell"} TEMPLE</h2>

      {/* Trade Type Toggle */}
      <div className="flex gap-1 bg-white/5 p-0.5 rounded-lg">
        <button
          onClick={() => {
            setIsBuying(true);
            setInputValue("");
          }}
          className={`flex-1 cursor-pointer py-1.5 rounded-md transition-all duration-200 text-[10px] sm:text-xs ${
            isBuying 
              ? "bg-white/10 text-white" 
              : "text-white/60 hover:text-white/80"
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => {
            setIsBuying(false);
            setInputValue("");
          }}
          className={`flex-1 cursor-pointer py-1.5 rounded-md transition-all duration-200 text-[10px] sm:text-xs ${
            !isBuying 
              ? "bg-white/10 text-white" 
              : "text-white/60 hover:text-white/80"
          }`}
        >
          Sell
        </button>
      </div>

      {/* Input Fields */}
      <div className="space-y-1 sm:space-y-1.5">
        <div className="flex justify-between items-center text-[10px] sm:text-xs">
          <span className="text-white/60">Amount</span>
          <span className="text-white/60">
            Balance: {currentBalance.isLoading ? '...' : `${currentBalance.formattedBalance}${balanceSymbol}`}
          </span>
        </div>
        
        <div className="flex flex-col gap-1 sm:gap-1.5">
          {/* Input Amount */}
          <div className="flex justify-between items-center px-2 py-1 sm:py-1.5 bg-white/5 rounded-lg">
            <input
              type="number"
              placeholder="0.0"
              min="0"
              step="0.01"
              value={inputValue}
              onChange={handleInputChange}
              className="bg-transparent outline-none w-full text-white text-xs sm:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-white/80 text-xs sm:text-sm">
              {isBuying ? "ETH" : "TEMPLE"}
            </span>
          </div>

          {/* Expected Output */}
          <div className="flex justify-between items-center px-2 py-1 sm:py-1.5 bg-white/5 rounded-lg">
            <input
              type="text"
              placeholder="0.0"
              disabled
              value={
                isQuoting ? "..." :
                quote?.amountOut
                  ? isBuying 
                    ? Number(formatUnits(quote.amountOut, 18)).toFixed(6)
                    : Number(formatEther(quote.amountOut)).toPrecision(6)
                  : "Unknown"
              }
              className="bg-transparent outline-none w-full text-white/60 text-xs sm:text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-white/80 text-xs sm:text-sm">
              {!isBuying ? "ETH" : "TEMPLE"}
            </span>
          </div>
          
          {/* Quote disabled warning */}
          {inputValue && Number(inputValue) > 0 && (
            <div className="text-yellow-400 text-[10px] sm:text-xs px-2">
              ⚠️ Price quotes disabled - trading with 50% slippage tolerance
            </div>
          )}
        </div>
      </div>

      {/* Swap Button */}
      <button 
        onClick={handleSwap}
        disabled={
          isSwapping || 
          !inputValue || 
          Number(inputValue) <= 0 || 
          hasInsufficientBalance ||
          currentBalance.isLoading
        }
        style={{
          backgroundColor: backgroundColor,
          borderColor: borderColor,
          boxShadow: `0 1px 3px ${borderColor}40`
        }}
        className="w-full text-white py-1.5 sm:py-2 rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
      >
{isSwapping 
          ? "Swapping..." 
          : currentBalance.isLoading
            ? "Loading balance..."
            : hasInsufficientBalance
              ? "Insufficient balance"
              : `${isBuying ? "Buy" : "Sell"} (no quotes)`
        }
      </button>
    </div>
  );
};

export default SwapComponent;