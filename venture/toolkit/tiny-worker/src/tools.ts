// One tool for Ledger Desk: look up a made-up bakery's categories.
// All data is invented for learning; nothing here is a real business.

export const lookupCategories = {
  name: "lookupCategories",
  description:
    "Return the chart of accounts (categories) for the business so a bank line can be categorized.",
  inputSchema: {
    type: "object" as const,
    properties: {
      business: {
        type: "string",
        description: "Business identifier, e.g. 'sunny-bakery'",
      },
    },
    required: ["business"],
  },
  run(input: { business: string }): string {
    // Made-up chart of accounts for a made-up bakery.
    const accounts: Record<string, string[]> = {
      "sunny-bakery": [
        "Ingredients",
        "Rent",
        "Utilities",
        "Equipment",
        "Repairs & Maintenance",
        "Payroll",
        "Sales Income",
        "Other Income",
        "Bank Fees",
        "Software & Subscriptions",
        "Travel",
        "Office Supplies",
        "Owner's Drawings",
        "Loan Repayment",
        "Taxes & Licenses",
      ],
    };
    const found = accounts[input.business];
    if (!found) return `No accounts for business '${input.business}'.`;
    return JSON.stringify({ business: input.business, categories: found });
  },
};
