/**
 * GAME_SALT:
 * The 64-character hash of the very first mined Tron block.
 * This serves as the initial entropy source for BustX game verifications,
 * ensuring that all game outcomes are provably fair and tied to the blockchain.
 *
 * TERMINATING_HASH:
 * The hash of the game that comes before the first actual BustX game.
 * This serves as the terminating reference for the initial hash chain,
 * allowing players to independently verify the integrity of all subsequent games.
 */
export const GAME_SALT = "00000000000000010ff5414c5cfbe9eae982e8cef7eb2399a39118e1206c8247";
export const TERMINATING_HASH = "75c4d97f6011c57d86cf078c00a3e1b1a796fb1044b2bb198be5f92aea493161";