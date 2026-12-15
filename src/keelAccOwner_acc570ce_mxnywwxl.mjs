const halfUp = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  roundingMode: 'halfExpand',
})

export function formatCentsAcc_acc570ce_mxnywwxl(amount) {
  // Round the decimal amount before converting to cents to preserve ties like 1.005.
  const cents = Number(halfUp.format(amount).replace('.', ''))
  return cents === 0 ? 0 : cents
}
