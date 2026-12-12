export const shopLatitude = 33.6882261
export const shopLongitude = 73.0493968

const shopTimeZone = 'Asia/Karachi'
const shopDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: shopTimeZone, year: 'numeric', month: 'numeric', day: 'numeric',
})
const shopClock = new Intl.DateTimeFormat('en-US', {
  timeZone: shopTimeZone, hour: 'numeric', minute: '2-digit', hour12: true,
})
const minuteMs = 60_000
const radiansPerDegree = Math.PI / 180

export function getMaghribEstimate(now = new Date()): string | null {
  const { year, month, day } = Object.fromEntries(
    shopDate.formatToParts(now).map(({ type, value }) => [type, Number(value)]),
  )
  const date = Date.UTC(year, month - 1, day)
  const yearStart = Date.UTC(year, 0, 1)
  const yearLength = Date.UTC(year + 1, 0, 1) - yearStart

  // NOAA solar position equations, evaluated at local noon for a sunset estimate.
  // https://gml.noaa.gov/grad/solcalc/solareqns.PDF
  const angle = 2 * Math.PI * (date - yearStart) / yearLength
  const equationOfTime = 229.18 * (
    0.000075 + 0.001868 * Math.cos(angle) - 0.032077 * Math.sin(angle)
    - 0.014615 * Math.cos(2 * angle) - 0.040849 * Math.sin(2 * angle)
  )
  const declination = 0.006918 - 0.399912 * Math.cos(angle) + 0.070257 * Math.sin(angle)
    - 0.006758 * Math.cos(2 * angle) + 0.000907 * Math.sin(2 * angle)
    - 0.002697 * Math.cos(3 * angle) + 0.00148 * Math.sin(3 * angle)

  const latitude = shopLatitude * radiansPerDegree
  const sunsetZenith = 90.833 * radiansPerDegree
  const sunsetHourAngle = Math.acos(
    (Math.cos(sunsetZenith) - Math.sin(latitude) * Math.sin(declination))
    / (Math.cos(latitude) * Math.cos(declination)),
  ) / radiansPerDegree
  const sunsetUtcMinutes = 720 - 4 * (shopLongitude - sunsetHourAngle) - equationOfTime
  const roundedUtcMinutes = Math.round(sunsetUtcMinutes / 15) * 15

  return Number.isFinite(roundedUtcMinutes)
    ? shopClock.format(date + roundedUtcMinutes * minuteMs)
    : null
}
