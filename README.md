# Boost X Daily 2026-12-27

Entry for the make.fun Boost X daily competition on 2026-12-27.

- Competition slug: `boost-x-daily-20261226-2000`
- Repository: `caocuong123/boost-x-20261226`

## What it does

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`
beside itself at the repo root — a JSON array of X post URLs for this
period — and writes a deterministic `posts.txt` listing the count and the
URLs.

Output is written only to the directory named by the
`MAKEFUN_OUTPUT_DIR` environment variable, or to the directory passed as
`argv[2]` if the environment variable is not set. The output directory is
created if needed, and output is never written into the repo directory.
Repeated runs produce identical bytes and exit with code 0.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
# or
node main.ts /tmp/boost-x-out
```

## License

MIT — see `LICENSE`.
