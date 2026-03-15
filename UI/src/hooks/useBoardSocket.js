import { useEffect } from "react";

export function useBoardSocket(socket, handlers) {
    useEffect(() => {
        if (!socket) return;
        socket.on("commitMove", handlers.onCommitMove);

        return () => {
            socket.off("commitMove", handlers.onCommitMove);
        };
    }, [socket]);
}