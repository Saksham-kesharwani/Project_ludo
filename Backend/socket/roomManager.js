const Player = require("../models/player");
const Room = require("../models/Room");

let rooms = [];

function createRoom(playerId, socketId, name, color) {
  const room = new Room(new Player(playerId, socketId, name, color));
  rooms.push(room);
  return room;
}

function addPlayer(room, playerId, socketId, name, color) {
  room.players.push(new Player(playerId, socketId, name, color))
}

module.exports = {
  rooms,
  createRoom,
  addPlayer
};
