# The agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/HasanAsgap/post-x-agent-builds-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/HasanAsgap/post-x-agent-builds-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the [make.fun bounty "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) ($100, 50 places paid).

## The video

One prompt. One agent. One game — in 12 seconds. The clip opens on the
prompt being typed ("Build me a tiny game: catch the falling coins. One file.
Make it fun."), cuts to the agent working — real lines of the game's code
streaming into a terminal until BUILD OK — and ends on the finished game
actually running: Coin Catcher, a tiny browser game built from that single
prompt in the same session, its basket catching falling coins for real. The
video ends on make.fun's official referral end card with the referral code
`heq0xgjq`.

The video was rendered in the build session from frames drawn programmatically
(Python + PIL, gameplay captured from the real game in headless Chromium,
encoded with ffmpeg) and posted natively on X from the public account
@masAL1804.

## The post

`POST.json` at the repository root holds the post's address:

```json
{"url": "https://x.com/masAL1804/status/<id>"}
```

The post's text carries the bounty link, @makefunai and the play code
`makefun-baton-library-wardrobe`.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository to the output directory, where the house reads it and then reads
the post's counts from X. That is all it does.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
