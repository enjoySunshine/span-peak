let compares = 0

export function resetVisits() {
  compares = 0
}

export function visits() {
  return compares
}

export function walkTake(samples, columnCount, onStep) {
  const width = samples.length / columnCount
  for (let column = 0; column < columnCount; column += 1) {
    const start = column * width
    const end = start + width
    for (let index = 0; index < samples.length; index += 1) {
      compares += 1
      if (index >= start && index < end) onStep(index, samples[index])
    }
  }
}
