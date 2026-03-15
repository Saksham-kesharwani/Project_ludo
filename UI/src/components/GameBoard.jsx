import Cell from "./Cell";
import HomeArea from "./HomeArea";
import Center from "./Center";
import { COLORS, SETUP_CELLS, RUN_SEQUENCE, POSITIONS, SAFE_CELLS } from "./boardData";
import { getDivCenter, getDivBottomCenter, delay, groupTokensByCell } from "./utilFunctions";
import { useEffect, useRef, useState } from "react";
import Token from "./Token";
import { socket } from "../socket.js";
import { useBoardSocket } from "../hooks/useBoardSocket.js";

function GameBoard({
    currentTurn,
    playerColor,
    playerMap,
    isDiceLocked,
    playerId,
    diceResult,
    roomCode
}) {
    const cellRefs = useRef({});
    const tokenRefs = useRef({ red: [], blue: [], green: [], yellow: [] });
    const [tokenPos, setTokenPos] = useState({
        red: [null, null, null, null],
        blue: [null, null, null, null],
        green: [null, null, null, null],
        yellow: [null, null, null, null]
    });
    let cellData = groupTokensByCell(tokenPos);

    async function moveAhead(color, tokenId, finalId) {
        const initialId = tokenPos[color][tokenId];
        let Index = RUN_SEQUENCE[color].indexOf(initialId);
        console.log("initialId ", initialId);
        console.log("Index ", Index)
        const initCordinate = getDivCenter(cellRefs.current[RUN_SEQUENCE[color][Index]]);
        while (RUN_SEQUENCE[color][Index] != finalId) {
            const finalCordinate = getDivCenter(cellRefs.current[RUN_SEQUENCE[color][Index]]);
            Index++;
            const tokenElem = tokenRefs.current[color][tokenId];
            const dx = finalCordinate.x - initCordinate.x;
            const dy = finalCordinate.y - initCordinate.y;
            tokenElem.style.transform = `translate(${dx}px, ${dy}px)`;
            await delay(200);
        }
        setTokenPos(prev => ({
            ...prev,
            [color]: prev[color].map((pos, i) =>
                i == tokenId ? finalId : pos
            )
        }));
    }

    async function toGround(color, tokenId) {
        const tokenElem = tokenRefs.current[color][tokenId];
        const initCordinate = getDivBottomCenter(tokenElem);
        const finalPos = RUN_SEQUENCE[color][0];
        const finalCordinate = getDivCenter(cellRefs.current[finalPos]);
        const dx = finalCordinate.x - initCordinate.x;
        const dy = finalCordinate.y - initCordinate.y;
        tokenElem.style.transform = `translate(${dx}px, ${dy}px)`;
        await delay(200);
        setTokenPos(prev => ({
            ...prev,
            [color]: prev[color].map((pos, i) =>
                i == tokenId ? finalPos : pos
            )
        }));
    }

    async function toHome(color, tokenId) {
        const initialId = tokenPos[color][tokenId];
        let Index = RUN_SEQUENCE[color].indexOf(initialId);
        const initCordinate = getDivCenter(cellRefs.current[RUN_SEQUENCE[color][Index]]);
        const tokenElem = tokenRefs.current[color][tokenId];
        tokenElem.style.left = `11%`;
        while (Index >= 0) {
            const finalCordinate = getDivCenter(cellRefs.current[RUN_SEQUENCE[color][Index--]]);
            const dx = finalCordinate.x - initCordinate.x;
            const dy = finalCordinate.y - initCordinate.y;
            tokenElem.style.transform = `translate(${dx}px, ${dy}px)`;
            await delay(200);
        }
        setTokenPos(prev => ({
            ...prev,
            [color]: prev[color].map((pos, i) =>
                i == tokenId ? null : pos
            )
        }));
    }

    async function onTokenClick(color, tokenId, cellId) {
        console.log("asasa");
        if (isDiceLocked && currentTurn == playerColor && color == playerColor) {
            console.log("sent");
            socket.emit("validateMove", { playerId, tokenId, cellId, diceResult, roomCode });
        }
    }

    useEffect(() => {
        cellData = groupTokensByCell(tokenPos);
        for (const cellId in cellData) {
            for (const color in cellData[cellId]) {
                if (!SAFE_CELLS.includes(parseInt(cellId)) && Object.keys(cellData[cellId]).length > 1 && color != currentTurn) {
                    cellData[cellId][color].forEach((token) => {
                        toHome(color, token.tokenId);
                    })
                }
            }
        }
    }, [tokenPos])

    useBoardSocket(socket, {
        onCommitMove: async ({ from, to, color, tokenId }) => {
            if (from == 0) {
                await toGround( color, tokenId );
            } else {
                console.log("color ", color);
                console.log("tokenId ", tokenId);
                console.log("to ", to);
                await moveAhead( color, tokenId, to );
            }
        }
    })

    return (
        <div className="gameBoard">
            {COLORS.map((color) => (
                <HomeArea
                    key={color}
                    color={color}
                    children={tokenPos[color]
                        .map((pos, i) =>
                            (pos == null && playerMap[color]) ?
                                <Token
                                    color={color}
                                    setRef={(el) => { if (el) tokenRefs.current[color][i] = el; }}
                                    onclick={() => onTokenClick(color, i, 0)} /> : "")}
                    Name={playerMap[color]}
                />
            ))}

            {SETUP_CELLS.map(([id, cellClass, childClass]) => (
                <Cell
                    key={id}
                    className={`cell ${cellClass || ""}`}
                    setRef={(el) => {
                        if (el) cellRefs.current[id] = el;
                    }}>
                    {childClass && <div className={childClass} />}
                    {
                        cellData[id] ? (
                            Object.keys(cellData[id]).map((color, i) =>
                                cellData[id][color].map(token =>
                                    <Token
                                        key={`${color}-${token.tokenId}`}
                                        color={color}
                                        setRef={(el) => {
                                            if (el) tokenRefs.current[color][token.tokenId] = el;
                                        }}
                                        x={`${POSITIONS[Object.keys(cellData[id]).length][i]}`}
                                        onclick={() => onTokenClick(color, token.tokenId, id)}
                                    />
                                ))
                        ) : null
                    }
                </Cell>
            ))}
            <Center />
        </div>
    );
}

export default GameBoard;