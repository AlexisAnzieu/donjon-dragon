<div align="center">

# D&D craft

**A virtual tabletop and toolbox for Dungeons & Dragons sessions.**

[**dnd.h2t.club**](https://dnd.h2t.club) · An [h2t.club](https://www.h2t.club) initiative

<img src="docs/screenshot.jpg" alt="D&D craft home page" width="820">

</div>

## Features

| | |
| --- | --- |
| **Game board** | Real-time tokens, fog of war, zoom and pan, background images, fullscreen |
| **Tokens** | Hit points, size, visibility, context menu actions |
| **Monsters** | Searchable bestiary, stat blocks printable on a thermal printer |
| **Characters** | Character builder and personality quiz |
| **Equipment** | Weapons and armor |
| **Sound** | Personal libraries, Freesound search, MIDI controller support |
| **Lights** | Effects through Lumia Stream and WLED |
| **Sessions** | Campaign and session tracking |

<img src="docs/monsters.jpg" alt="Bestiary with name filter and stats" width="820">

## Getting started

You need Node.js 24, MySQL 8, a [Cloudinary](https://cloudinary.com) account, a [Freesound](https://freesound.org/apiv2/apply/) API key and an OpenID Connect provider for sign-in. A MIDI controller, a thermal printer and connected lights are optional.

```bash
git clone https://github.com/AlexisAnzieu/donjon-dragon.git
cd donjon-dragon
npm install
cp .env.example .env.local   # fill in your credentials
npm run prisma:migrate
```

Then start both servers:

```bash
npm run dev          # Next.js, http://localhost:3000
npm run party:dev    # real-time server, port 1999
```

## Commands

| Command | Effect |
| --- | --- |
| `npm run prisma:migrate` | Create and apply a database migration |
| `npm run prisma:studio` | Browse the database |
| `npm run prisma:reset` | Reset the database (deletes all data) |
| `npm run party:deploy` | Deploy the real-time server to Cloudflare |

A pre-push hook deploys the real-time server when `party/` or `wrangler.jsonc` changed. Skip it with `SKIP_PARTY_DEPLOY=1 git push`.

## Project structure

```text
app/game/     Board, tokens, sound and light controls
app/api/      API routes
app/monsters, app/character, app/weapons, app/armors
lib/          Auth, WebSocket, printer, Freesound, Lumia, WLED
party/        Real-time server (PartyServer on Cloudflare Workers)
prisma/       Schema and migrations
```

## Tech stack

Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma, MySQL, PartyServer (Cloudflare Workers), OpenID Connect, Vercel.

## Contributing

Issues and pull requests are welcome.

## License

[MIT](LICENSE). Not affiliated with Wizards of the Coast. D&D and Dungeons & Dragons are trademarks of Wizards of the Coast LLC.
