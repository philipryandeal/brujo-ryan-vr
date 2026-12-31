# Room packs

Each new room lives here as one file, `src/rooms/<scene-id>.js`, beside its stage in
`src/scenes/<scene-id>.js`. The server lists this folder at `/src/rooms/manifest.js`,
and the shared files load every pack from that list. See `BUILDERS.md`.
