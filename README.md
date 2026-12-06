![make.fun](https://make.fun/badge/news-image-20261206.svg)
![rank](https://make.fun/badge/news-image-20261206/Ezreal23/news-image-20261206/rank.svg)
![reward](https://make.fun/badge/news-image-20261206/Ezreal23/news-image-20261206/reward.svg)

# Sum up 6 December's world news in one image

A newspaper front page for **Sunday 6 December 2026**, made for the [make.fun bounty](https://make.fun/bounty/news-image-20261206).

Six stories from that day, across regions and fields:

- Pakistan: attack at the Reko Diq copper-gold mine, 8 hostages killed
- First U.S. military execution in 65 years, in Texas
- Five tankers on fire in the Strait of Hormuz
- Israel says it killed the Hamas military chief in Gaza
- Schumer to retire in 2028 after nearly 50 years
- Australia: under-16 social media ban hits 1.5M accounts

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`. The image is 1024×1024, under 1 MiB, and the program runs with no network, so two runs write identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
