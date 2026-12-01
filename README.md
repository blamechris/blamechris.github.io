# blamechris.github.io

Personal portfolio site, served at [www.blamechris.com](https://www.blamechris.com) via GitHub Pages (branch: `gh-pages`).

## ARchery

ARchery is hosted at https://archery.blamechris.com/. Both `/archery/` and `/play/` on this site are redirect pages to it. The older compiled builds under `archery/assets/` are kept so cached pages still load, but they are no longer served from `/archery/`.

## Benchmark history

The buildless [benchmark history](https://www.blamechris.com/benchmarks/) publishes reviewed aggregate ChroSift pilot observations. `benchmarks/data.json` is the only result source. See [the maintenance guide](benchmarks/README.md) for schema rules, validation, local preview and publication review. Run `node benchmarks/history.test.js` before publishing a data or explorer change.
