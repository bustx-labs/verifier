import {sha256} from "@noble/hashes/sha256";
import {bytesToHex, hexToBytes, utf8ToBytes} from "@noble/hashes/utils";
import {GAME_SALT} from "./constants";
import {gameResult} from "./utils/math";

export type GameResult = {
    id: number;
    bust: number;
    hash: string;
};

export interface VerificationValues {
    gameHash: string;
    gameNumber: number;
    iterations: number;
    verifyChain: boolean;
}

// Function to calculate results and optionally verify the hash chain
function calculateResults(
    gameNumber: number,
    gameHashHex: string,
    iterations: number,
    verifyChain: boolean
) {
    const chainStart = 1; // Always start from first game

    let gameHash = hexToBytes(gameHashHex);
    let gameId = gameNumber;

    for (; gameId >= chainStart; gameId--) {
        const currentGameHash = gameHash;

        // Hash binary value
        gameHash = sha256(gameHash);

        let bust = 0;

        if (iterations-- > 0) {
            bust = gameResult(utf8ToBytes(GAME_SALT), currentGameHash);

            sendGameResult({
                id: gameId,
                bust,
                hash: bytesToHex(currentGameHash),
            });

            if (iterations === 0 || gameId === chainStart) {
                sendDoneSignal();
                if (!verifyChain) {
                    break;
                }
            }
        }
    }

    if (verifyChain) {
        sendTerminatingHash(bytesToHex(gameHash));
    }
}

self.addEventListener(
    "message",
    async ({
               data: {gameHash, gameNumber, iterations, verifyChain},
           }: MessageEvent<VerificationValues>) => {
        calculateResults(gameNumber, gameHash, iterations, verifyChain);
    }
);

function sendDoneSignal() {
    self.postMessage({
        done: true,
    });
}

function sendGameResult(gameResult: GameResult) {
    self.postMessage({
        gameResult,
    });
}

function sendTerminatingHash(terminatingHash: string) {
    self.postMessage({
        terminatingHash,
    });
}