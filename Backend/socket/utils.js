const RUN_SEQUENCE = {
  red: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, `r13`, `r14`, `r15`, `r16`, `r17`],
  blue: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, `b52`, `b53`, `b54`, `b55`, `b56`],
  green: [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, `g26`, `g27`, `g28`, `g29`, `g30`],
  yellow: [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, `y39`, `y40`, `y41`, `y42`, `y43`]
}

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function findRoomByRoomCode(rooms, roomCode) {
  const room = rooms.find(room => room.code == roomCode);
  return room;
}

function getColorsList(room) {
  let list = {};
  room.players.forEach(player => {
    list[player.color] = player.name;
  });
  return list;
}

function isPlayerExists(playerId, room) {
  const player = room.players.find(player => player.playerId == playerId)
  if (player) return true;
  return false;
}

function leavePlayer(playerId, room, rooms) {
  const index = room.players.findIndex(player => player.playerId == playerId);
  if (index !== -1) {
    room.players.splice(index, 1);
  }
  if (room.players.length == 0) {
    console.log(room)
    const index = rooms.findIndex(Room => Room.code = room.code);
    if (index !== -1) {
      rooms.splice(index, 1);
      console.log("Room Deleted");
    }
  }
}

function generateRotAngles() {
  const rotX = Math.trunc(Math.random() * 100 - 50);
  const rotY = Math.trunc(Math.random() * 100 - 50);
  let turnX = rotX / 4 - Math.trunc(rotX / 4);
  let turnY = rotY / 4 - Math.trunc(rotY / 4);
  return [90 * rotX, 90 * rotY, getDiceResult(turnX, turnY)]
}

function getDiceResult(X, Y) {
  const lookupTable = {
    "0,0": 6,
    "0,0.25": 3,
    "0,0.5": 1,
    "0,0.75": 4,
    "0,-0.25": 4,
    "0,-0.5": 1,
    "0,-0.75": 3,

    "0.25,0": 2,
    "0.25,0.25": 2,
    "0.25,0.5": 2,
    "0.25,0.75": 2,
    "0.25,-0.25": 2,
    "0.25,-0.5": 2,
    "0.25,-0.75": 2,

    "-0.25,0": 5,
    "-0.25,0.25": 5,
    "-0.25,0.5": 5,
    "-0.25,0.75": 5,
    "-0.25,-0.25": 5,
    "-0.25,-0.5": 5,
    "-0.25,-0.75": 5,

    "-0.5,0": 1,
    "-0.5,0.25": 4,
    "-0.5,0.5": 6,
    "-0.5,0.75": 3,
    "-0.5,-0.25": 3,
    "-0.5,-0.5": 6,
    "-0.5,-0.75": 4,

    "0.5,0": 1,
    "0.5,0.25": 4,
    "0.5,0.5": 6,
    "0.5,0.75": 3,
    "0.5,-0.25": 3,
    "0.5,-0.5": 6,
    "0.5,-0.75": 4,

    "0.75,0": 5,
    "0.75,0.25": 5,
    "0.75,0.5": 5,
    "0.75,0.75": 5,
    "0.75,-0.25": 5,
    "0.75,-0.5": 5,
    "0.75,-0.75": 5,

    "-0.75,0": 2,
    "-0.75,0.25": 2,
    "-0.75,0.5": 2,
    "-0.75,0.75": 2,
    "-0.75,-0.25": 2,
    "-0.75,-0.5": 2,
    "-0.75,-0.75": 2,
  };

  const key = `${X},${Y}`;
  return lookupTable[key];
}

function getPlayerByPlayerId(room, playerId) {
  const player = room.players.find(player => player.playerId == playerId)
  return player;
}

function isAnyTokenOnBoard(room, playerId) {
  const player = getPlayerByPlayerId(room, playerId);
  player.tokens.forEach(token => {
    if (token.pos != 0 && RUN_SEQUENCE[player.color].indexOf(token.pos) != -1) {
      return true;
    }
  })
  return false;
}

function isAnyMovePossible(room, playerId, number) {
  const player = getPlayerByPlayerId(room, playerId);
  player.tokens.forEach(token => {
    const index = RUN_SEQUENCE[player.color].indexOf(token.pos);
    if (index == -1) return false;
    const finalIndex = index + number;
    if (finalIndex > RUN_SEQUENCE[player.color].length) return false;
    return true;
  })
}

function changeTurn(room) {
  room.turn.index = (room.turn.index + 1) % room.players.length;
  room.turn.playerId = room.players[room.turn.index].playerId;
  room.turn.lastDice = null;
  room.turn.lastMove = null;
  room.turn.canRoll = true;
}

function findFinalPos(color, cellId, diceResult) {
  if (cellId == 0) {
    return RUN_SEQUENCE[color][0];
  } else {
    const index = RUN_SEQUENCE[color].indexOf(cellId);
    return RUN_SEQUENCE[color][index + diceResult];
  }
}

module.exports = {
  generateRoomCode,
  findRoomByRoomCode,
  getColorsList,
  isPlayerExists,
  leavePlayer,
  generateRotAngles,
  isAnyTokenOnBoard,
  isAnyMovePossible,
  changeTurn,
  getPlayerByPlayerId,
  findFinalPos
};