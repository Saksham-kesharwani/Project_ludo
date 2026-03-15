import { useEffect } from "react";

export function useGameSocket(socket, handlers) {
    useEffect(() => {
        if (!socket) return;
        socket.on("setUp", handlers.onSetUp);
        socket.on("userColor", handlers.onSetUserColor);
        socket.on("rotateDice", handlers.rotateDice);
        socket.on("turnChanged", handlers.changeTurn);
        socket.on("changeLockDiceState", handlers.onChangeLockDiceState);
        
        return () => {
            socket.off("setUp", handlers.onSetUp);
            socket.off("userColor", handlers.onSetUserColor);
            socket.off("rotateDice", handlers.rotateDice);
            socket.off("turnChanged", handlers.changeTurn);
            socket.off("changeLockDiceState", handlers.onChangeLockDiceState);
        };
    }, [socket]);
}