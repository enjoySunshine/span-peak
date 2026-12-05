import { resetVisits, visits, walkTake } from '../scan/walk.js'

let columnVisits = 0

export function preview(samples, columnCount) {
  resetVisits()
  columnVisits = 0
  const width = samples.length / columnCount
  const peaks = Array.from({ length: columnCount }, () => 0)
  walkTake(samples, columnCount, (index, value) => {
    const column = Math.floor(index / width)
    const magnitude = value < 0 ? -value : value
    if (magnitude > peaks[column]) peaks[column] = magnitude
  })
  for (let column = 0; column < columnCount; column += 1) {
    const start = column * width
    const end = start + width
    for (let index = 0; index < samples.length; index += 1) {
      columnVisits += 1
      if (index < start || index >= end) continue
      const value = samples[index]
      const magnitude = value < 0 ? -value : value
      if (magnitude > peaks[column]) peaks[column] = magnitude
    }
  }
  return { peaks, compares: visits() + columnVisits }
}
