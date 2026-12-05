function noise(length, mul, mod) {
  const samples = []
  for (let i = 0; i < length; i += 1) samples.push(((i * mul) % mod) - 25)
  return samples
}

function plant(samples, marks) {
  for (const index of Object.keys(marks)) samples[Number(index)] = marks[index]
  return samples
}

export function longTake() {
  return plant(noise(2400, 17, 51), {
    20: 90,
    340: -130,
    610: 71,
    980: -111,
    1210: 104,
    1590: -88,
    1860: 96,
    2190: -77
  })
}

export function shortTake() {
  return plant(noise(1000, 13, 40), {
    15: 61,
    260: -80,
    510: 44,
    770: -53
  })
}
