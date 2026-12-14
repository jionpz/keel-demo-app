export function formatCentsAcc_acc563li_mxnx24j4(amount) {
  // Shift the decimal point before rounding so 1.005 becomes exactly 100.5 cents.
  const [digits, exponent] = Math.abs(amount).toExponential().split('e')
  const cents = Math.round(Number(`${digits}e${Number(exponent) + 2}`))
  return amount < 0 && cents !== 0 ? -cents : cents
}
