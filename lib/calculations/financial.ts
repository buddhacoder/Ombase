/**
 * Calculates Net Operating Income (NOI)
 * NOI = Gross Rental Income - Operating Expenses
 */
export const calculateNOI = (grossIncome: number, operatingExpenses: number): number => {
  return grossIncome - operatingExpenses;
};

/**
 * Calculates Cap Rate
 * Cap Rate = NOI / Property Value
 */
export const calculateCapRate = (noi: number, propertyValue: number): number => {
  if (propertyValue === 0) return 0;
  return (noi / propertyValue) * 100;
};

/**
 * Calculates Cash-on-Cash Return
 * Cash-on-Cash Return = Annual Pre-Tax Cash Flow / Total Cash Invested
 */
export const calculateCashOnCash = (annualCashFlow: number, totalCashInvested: number): number => {
  if (totalCashInvested === 0) return 0;
  return (annualCashFlow / totalCashInvested) * 100;
};

/**
 * Calculates Debt Service Coverage Ratio (DSCR)
 * DSCR = NOI / Total Debt Service
 */
export const calculateDSCR = (noi: number, totalDebtService: number): number => {
  if (totalDebtService === 0) return 0;
  return noi / totalDebtService;
};

/**
 * Calculates Gross Rent Multiplier (GRM)
 * GRM = Property Price / Gross Annual Rent
 */
export const calculateGRM = (propertyPrice: number, grossAnnualRent: number): number => {
  if (grossAnnualRent === 0) return 0;
  return propertyPrice / grossAnnualRent;
};

/**
 * Calculates Cap Rate Spread
 * Cap Rate Spread = Property Cap Rate - Treasury Yield
 */
export const calculateCapRateSpread = (capRate: number, treasuryYield: number): number => {
  return capRate - treasuryYield;
};
