import { useEffect } from "react";

export function useRoomSocket(socket, handlers, active) {
  useEffect(() => {
    if (!socket || !active) return;
    socket.on("error", handlers.HandleError);
    socket.on("roomFound", handlers.onRoomFound);
    socket.on("playersWaiting", handlers.onPlayersWaiting);
    socket.on("gameStarted", handlers.onGameStarted);
    socket.on("roomLeaved", handlers.onRoomLeaved);
    return () => {
      socket.off("error", handlers.HandleError);
      socket.off("roomFound", handlers.onRoomFound);
      socket.off("playersWaiting", handlers.onPlayersWaiting);
      socket.on("gameStarted", handlers.onGameStarted);
      socket.on("roomLeaved", handlers.onRoomLeaved);
    };
  }, [socket, active]);
}
