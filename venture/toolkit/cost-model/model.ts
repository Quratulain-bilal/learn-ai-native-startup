// Cost model for Ledger Desk job costing
// Computes the cost of one job of keeping books for a small shop

// Model prices (in PKR per 1000 tokens) — quoted from interview data or assumed
const MODEL_PRICES = {
  // Sonnet 3.5: 250 PKR per 1000 tokens (approximate)
  sonnet: 250,
  // GPT-4o: 500 PKR per 1000 tokens (approximate)
  'gpt-4o': 500,
};

// Reviewer hourly cost in PKR — quoted from interview data
const REVIEWER_HOURLY_COST = 2000; // PKR 2000 per hour (shop owner's time value)

// Runtime minutes per job part
const RUNTIME = {
  categorizingTransactions: 2, // minutes
  matchingBankLines: 3, // minutes
  preparingMonthlyReports: 5, // minutes
};

// Review minutes per job part (minutes the shop owner spends reviewing)
const REVIEW_MINUTES = {
  categorizingTransactions: 10, // minutes
  matchingBankLines: 5, // minutes
  preparingMonthlyReports: 15, // minutes
};

/**
 * Compute the cost of one job of keeping books for a small shop.
 * 
 * @param jobDescription - Object describing the job with token counts and review minutes
 * @returns Object with total cost in PKR and contribution analysis
 */
export function computeJobCost({
  // Token counts per job part (in thousands of tokens)
  tokens: {
    categorizingTransactions = 0.5, // 500 tokens
    matchingBankLines = 0.3, // 300 tokens
    preparingMonthlyReports = 0.8, // 800 tokens
  },
  // Review minutes per job part
  reviewMinutes = {
    categorizingTransactions = 10,
    matchingBankLines = 5,
    preparingMonthlyReports = 15,
  },
  // Model to use (affects token price)
  model = 'sonnet',
): {
  totalTokensIn: number; // in thousands
  totalRuntimeMinutes: number;
  totalReviewMinutes: number;
  costInPKR: number;
  contributionInPKR: number | null;
  pricePerResult: number;
} {
  // Total tokens in thousands
  const totalTokensIn = 
    tokens.categorizingTransactions + 
    tokens.matchingBankLines + 
    tokens.preparingMonthlyReports;
  
  // Total runtime minutes — estimate based on standard runtimes
  const totalRuntimeMinutes = 
    RUNTIME.categorizingTransactions + 
    RUNTIME.matchingBankLines + 
    RUNTIME.preparingMonthlyReports;
  
  // Total review minutes
  const totalReviewMinutes = 
    REVIEW_MINUTES.categorizingTransactions + 
    REVIEW_MINUTES.matchingBankLines + 
    REVIEW_MINUTES.preparingMonthlyReports;
  
  // Cost calculation
  // totalTokensIn is in thousands; MODEL_PRICES is PKR per 1,000 tokens
  const tokenCost = totalTokensIn * MODEL_PRICES[model];
  const runtimeCost = totalRuntimeMinutes * (REVIEWER_HOURLY_COST / 60); // convert hour to minute
  const reviewCost = totalReviewMinutes * (REVIEWER_HOURLY_COST / 60);
  const costInPKR = tokenCost + runtimeCost + reviewCost;
  
  // Contribution = price - cost; we need a price to compute this
  // For now, set a price based on typical shopkeeper spending
  const pricePerResult = 5000; // PKR 5000 per month (typical bookkeeping service price)
  const contributionInPKR = pricePerResult - costInPKR;
  
  return {
    totalTokensIn,
    totalRuntimeMinutes,
    totalReviewMinutes,
    costInPKR,
    contributionInPKR,
    pricePerResult,
  };
}

// Example usage:
const result = computeJobCost({
  tokens: {
    categorizingTransactions: 0.5, // 500 tokens
    matchingBankLines: 0.3, // 300 tokens
    preparingMonthlyReports: 0.8, // 800 tokens
  },
  reviewMinutes: {
    categorizingTransactions: 10,
    matchingBankLines: 5,
    preparingMonthlyReports: 15,
  },
  model: 'sonnet',
});

console.log(`Job cost: PKR ${result.costInPKR.toFixed(2)}`);
console.log(`Contribution at PKR 5000 price: PKR ${result.contributionInPKR === null ? 'N/A' : result.contributionInPKR.toFixed(2)}`);
console.log(`Tokens processed: ${result.totalTokensIn}`);
console.log(`Review time: ${result.totalReviewMinutes} minutes`);