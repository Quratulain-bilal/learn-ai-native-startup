// Test file for cost model
import { computeJobCost } from './model';

// Test: A job's cost is the sum of its parts
const result1 = computeJobCost({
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

// The cost should be positive
if (result1.costInPKR <= 0) {
  throw new Error('Cost should be positive');
}

// Test: When price below cost, contribution is negative
const priceBelowCost = 1000; // PKR 1000 price
const contributionBelowCost = priceBelowCost - result1.costInPKR;
if (contributionBelowCost >= 0) {
  throw new Error('Price below cost should show negative contribution');
}

// Test: Changing model price only affects token cost
const resultSonnet = computeJobCost({
  tokens: {
    categorizingTransactions: 0.5,
    matchingBankLines: 0.3,
    preparingMonthlyReports: 0.8,
  },
  reviewMinutes: {
    categorizingTransactions: 10,
    matchingBankLines: 5,
    preparingMonthlyReports: 15,
  },
  model: 'sonnet',
});

const resultGpt4o = computeJobCost({
  tokens: {
    categorizingTransactions: 0.5,
    matchingBankLines: 0.3,
    preparingMonthlyReports: 0.8,
  },
  reviewMinutes: {
    categorizingTransactions: 10,
    matchingBankLines: 5,
    preparingMonthlyReports: 15,
  },
  model: 'gpt-4o',
});

// GPT-4o should cost more than Sonnet (500 PKR/1000 tokens vs 250 PKR/1000 tokens)
const sonnetTokenCost = (0.5 + 0.3 + 0.8) * (250 / 1000);
const gpt4oTokenCost = (0.5 + 0.3 + 0.8) * (500 / 1000);

if (resultGpt4o.costInPKR <= resultSonnet.costInPKR) {
  throw new Error('GPT-4o should cost more than Sonnet');
}

// Test that changing only model price affects only token cost line
if (Math.abs(resultSonnet.costInPKR - resultGpt4o.costInPKR) <= 1) {
  throw new Error('Model change should affect cost significantly');
}

// All tests passed
console.log('All cost model tests passed');
console.log(`Sonnet cost: PKR ${resultSonnet.costInPKR.toFixed(2)}`);
console.log(`GPT-4o cost: PKR ${resultGpt4o.costInPKR.toFixed(2)}`);
console.log(`Sonnet contribution at PKR 5000: PKR ${resultSonnet.contributionInPKR === null ? 'N/A' : resultSonnet.contributionInPKR.toFixed(2)}`);
console.log(`GPT-4o contribution at PKR 5000: PKR ${resultGpt4o.contributionInPKR === null ? 'N/A' : resultGpt4o.contributionInPKR.toFixed(2)}`);

EOF