/** Monthly annuity payment. `annualRate` is in percent, `months` > 0. */
export function loanPayment(amount: number, annualRate: number, months: number) {
  if (!(amount > 0) || !(months > 0) || !(annualRate >= 0)) return { monthly: 0, total: 0, interest: 0 };
  const r = annualRate / 100 / 12;
  const monthly = r === 0 ? amount / months : (amount * r) / (1 - Math.pow(1 + r, -months));
  const total = monthly * months;
  return { monthly, total, interest: total - amount };
}

/** Deposit income with interest paid out every month (no capitalisation). */
export function depositIncome(amount: number, annualRate: number, months: number) {
  if (!(amount > 0) || !(months > 0) || !(annualRate >= 0)) return { monthly: 0, interest: 0 };
  const monthly = (amount * annualRate) / 100 / 12;
  return { monthly, interest: monthly * months };
}
