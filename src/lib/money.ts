export const USD_RATE = 278;

export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatPKR(value: number) {
  return `PKR ${roundMoney(value).toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
}

export function formatUSD(value: number) {
  return `$${roundMoney(value / USD_RATE).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}
