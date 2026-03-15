class Player {
  constructor(playerId, socketId, name, color) {
    this.playerId = playerId;
    this.socketId = socketId;
    this.name = name;
    this.color = color;
    this.online = true;
    this.lastOnline = "online";
    this.consecutiveSixes = 0;
    this.tokens = [
      { id: 1, pos: 0 },
      { id: 2, pos: 0 },
      { id: 3, pos: 0 },
      { id: 4, pos: 0 },
    ];

    this.kills = 0;
    this.completed = 0;
    this.isWinner = false;

    this.leaveTimeout = null;
  }
}

module.exports = Player;