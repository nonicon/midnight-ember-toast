[![Midnight Toast Recipe Contest](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/nonicon/midnight-ember-toast/rank.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/nonicon/midnight-ember-toast/reward.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# Midnight Ember Toast

An entry for [The Midnight Toast Recipe Contest](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) on make.fun.

One thick slice of sourdough, four ordinary pantry ingredients, two minutes.
Salted butter melts into hot, crackling toast; honey threads over it in thin
ribbons; chili flakes bring a slow heat; flaky sea salt finishes it. Sweet,
salty, spiced — eaten standing at the counter, over the sink, at midnight.

## The recipe

> **Midnight Ember Toast**
>
> One thick slice of sourdough.
> Salted butter: 1 tbsp. Honey: 2 tsp. Chili flakes: a pinch. Flaky sea salt: a pinch.
>
> Toast the sourdough until the edges go deep amber and crackle, the middle still pillowy. Butter it at once, so it melts into the hot crumb. Thread the honey in thin ribbons, scatter the chili flakes, finish with salt. Sweet, salty, slow heat — the crust shatters, then soft butter. Eat it standing at the counter, over the sink, at midnight. Two minutes, one plate, nothing to wash.

## How it works

`main.ts` writes the recipe to `/output/entry.txt` (521 characters, inside the
competition's 1–600 character gate). The output is fully deterministic — the
same text on every run. It needs no network, no dependencies, and no secrets;
it runs on Node 22.18 or later.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts   # write somewhere else
```

## License

MIT — see [LICENSE](LICENSE).
