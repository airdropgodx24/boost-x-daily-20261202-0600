# Agent notes — boost-x-daily-20261202-0600

This repository is an entry in make.fun's "Boost make.fun's newest posts on X" bounty (slug `boost-x-daily-20261202-0600`, entries close 2026-12-03T06:00:00Z).

What is here:

- `main.ts` — Node 22, standard library only. Copies `POSTS.json` into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) byte for byte. Deterministic: no network, no clock, no randomness.
- `POSTS.json` — `{"posts": [...]}` naming 1 to 4 of the entrant's own X post addresses. It starts empty and is filled only with live URLs the entrant supplies after posting; never invent an address.
- `LICENSE` — MIT, written by the kit's `init` alongside the drand anchor in `.makefun/freshness.json`.

The posts themselves are made by the entrant from one public X account, each a quote of or a direct reply to a different @makefunai pool post (floor post 2127530658725556464 and later), each carrying make.fun and/or @makefunai plus the entrant's play code, with each answered make.fun post liked by the same account before submission. Posting, liking and submitting are the entrant's steps; this repository only carries the list.
