const { rooms, createRoom, addPlayer } = require("./roomManager");
const { findRoomByRoomCode,
  getColorsList,
  leavePlayer,
  generateRotAngles,
  isAnyTokenOnBoard,
  changeTurn,
  isAnyMovePossible,
  getPlayerByPlayerId,
  findFinalPos } = require("./utils");

module.exports = function (io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("isRoomExists", ({ roomCode }) => {
      const room = findRoomByRoomCode(rooms, roomCode)
      if (!room) return socket.emit("error", "Room Doesn't Exists!");
      if (room.players.length == 4) return socket.emit("error", "Room is Full");
      if (room.started) return socket.emit("error", "Game Already Started");
      if (room) return socket.emit("roomFound", { roomCode, Names: getColorsList(room) });
    });

    socket.on("JoinOnExistingRoom", ({ roomCode, playerId, name, color }) => {
      const room = findRoomByRoomCode(rooms, roomCode);
      if (!room.started) {
        addPlayer(room, playerId, socket.id, name, color);
        socket.join(roomCode);
        io.in(roomCode).emit("playersWaiting", { roomCode, Names: getColorsList(room) });
      } else {
        socket.emit("error", "Game Already Started!")
      }
    })

    socket.on("JoinOnNewRoom", ({ playerId, name, color }) => {
      const room = createRoom(playerId, socket.id, name, color);
      socket.join(room.code);
      socket.emit("playersWaiting", { roomCode: room.code, Names: getColorsList(room) });
    })

    socket.on("startGame", ({ playerId, roomCode }) => {
      const room = findRoomByRoomCode(rooms, roomCode);
      if (room.players.length > 1) {
        room.started = true;
        room.turn.playerId = room.players[room.turn.index].playerId;
        io.to(roomCode).emit("gameStarted");
        io.to(roomCode).emit("setUp", { colors: getColorsList(room), roomCode });
        io.to(roomCode).emit("turnChanged", { color: room.players[room.turn.index].color });
        room.players.forEach(player => {
          io.to(player.socketId).emit("userColor", { color: player.color });
        });
      } else {
        socket.emit("error", "Atleast 2 Players required");
      }
    })

    socket.on("leaveRoom", ({ playerId, roomCode }) => {
      const room = findRoomByRoomCode(rooms, roomCode);
      leavePlayer(playerId, room, rooms);
      socket.emit("roomLeaved");
      socket.leave(roomCode);
      if (!room.started) {
        socket.to(roomCode).emit("playersWaiting", { roomCode: room.code, Names: getColorsList(room) });
      }
    })

    socket.on("getDiceNumber", ({ color, roomCode, playerId }) => {
      const room = findRoomByRoomCode(rooms, roomCode);
      if (room?.players[room.turn.index].color == color && room.turn.playerId == playerId) {
        if (room.turn.canRoll) {
          const diceData = generateRotAngles();
          io.to(roomCode).emit("rotateDice", { color, diceData });
          room.turn.canRoll = false;
          room.turn.lastDice == null ? room.turn.lastDice = [diceData[2]] : room.turn.lastDice.push(diceData[2]);
          if (diceData[2] != 6 && (!isAnyTokenOnBoard(room, playerId) && !isAnyMovePossible(room, playerId, diceData[2]))) {
            changeTurn(room);
            io.to(roomCode).emit("turnChanged", { color: room.players[room.turn.index].color });
          }
        }
      }
    });

    socket.on("validateMove", ({ playerId, tokenId, cellId, diceResult, roomCode }) => {
      console.log("recieved")
      const room = findRoomByRoomCode(rooms, roomCode);
      if (room?.turn?.playerId == playerId && room.turn.lastDice[room.turn.lastDice.length - 1] == diceResult) {
        const player = getPlayerByPlayerId(room, playerId);
        if (player?.tokens[tokenId].pos == cellId) {
          const to = findFinalPos(player.color, cellId, diceResult);
          io.to(roomCode).emit("commitMove", ({ from: cellId, to, color: player.color, tokenId }));
          player.tokens[tokenId].pos = to;
          if (diceResult == 6) {
            room.turn.lastMove = to;
            room.turn.canRoll = true;
            socket.emit("changeLockDiceState", false);
          } else {
            changeTurn(room);
            io.to(roomCode).emit("turnChanged", { color: room.players[room.turn.index].color });
          }
        }
      }
    })

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
