const { generateRoomCode } = require("../socket/utils");

class Room {
  constructor(player) {
    this.code = generateRoomCode();
    this.createdAt = Date.now();
    this.started = false;
    this.finished = false;
    this.settings = { turnTimeLimit: 30 };
    this.players = [player];
    this.turn = {
      index: 0,
      playerId: null,
      lastDice: null,
      lastMove: null,
      canRoll: true,
    };
  } 
}

module.exports = Room;