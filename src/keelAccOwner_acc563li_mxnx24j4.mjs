export function formatCentsAcc_acc563li_mxnx24j4(amount) {
  const [mantissa, exponent] = Math.abs(amount).toExponential().split('e')
  if (exponent === undefined) return NaN

  // One leading digit plus two decimal places gives the cut for whole cents.
  const cut = Number(exponent) + 3
  if (cut < 0) return 0

  const digits = mantissa.replace('.', '')
  const wholeCents = BigInt(digits.slice(0, cut).padEnd(cut, '0') || '0')
  const cents = Number(digits[cut] >= '5' ? wholeCents + 1n : wholeCents)
  return amount < 0 && cents !== 0 ? -cents : cents
}
