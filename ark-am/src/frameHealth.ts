// Observe actual frame delivery, including CPU stalls and GPU backpressure.
// Give the first shader compile time to finish. Ignore isolated long tasks
// by counting the proportion of late frames instead of averaging durations.
export function frameHealth() {
  let started = 0
  let previous = 0
  let samples = 0
  let late = 0

  function reset() {
    started = previous = samples = late = 0
  }

  function struggling(now: number) {
    if (!started) started = now + 900
    if (now < started) return false
    if (previous) {
      samples++
      if (now - previous > 42) late++
    }
    previous = now
    if (now - started < 1800 || samples < 8) return false
    const overloaded = late >= samples * 0.65
    started = now
    samples = late = 0
    return overloaded
  }
  return { struggling, reset }
}
