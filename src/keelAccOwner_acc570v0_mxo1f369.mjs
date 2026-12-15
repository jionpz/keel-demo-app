const halfUp = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  roundingMode: 'halfExpand',
})

export function formatCentsAcc_acc570v0_mxo1f369(amount) {
  // Round before scaling because 1.005 * 100 falls just below 100.5.
  const cents = Number(halfUp.format(amount).replace('.', ''))
  return cents === 0 ? 0 : cents
}
