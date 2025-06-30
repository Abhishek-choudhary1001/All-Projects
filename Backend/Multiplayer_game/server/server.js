const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const validWords = ['brave', 'crane', 'dwarf', 'eagle', 'fable', 'giant', 'honey', 'igloo', 'jolly'];

let gameState = 'waiting';
let round = 1;
const players = new Map();
let countdownTimer;

function broadcast(message) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

function startRound() {
  gameState = 'inProgress';
  let timeLeft = 30;
  
  broadcast({ type: 'roundStart', round, message: `Round ${round} has started! Guess a 5-letter word.`, timeLeft });

  countdownTimer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      broadcast({ type: 'timerUpdate', timeLeft });
    } else {
      clearInterval(countdownTimer);
      endRound();
    }
  }, 1000);
}

function endRound() {
  gameState = 'finished';

  const guesses = Array.from(players.values())
    .map(p => p.guess)
    .filter(guess => guess !== '');

  const uniqueGuesses = [...new Set(guesses)];

  uniqueGuesses.forEach(guess => {
    const playersWithGuess = Array.from(players.entries()).filter(([_, p]) => p.guess === guess);
    if (playersWithGuess.length > 1) {
      playersWithGuess.forEach(([ws, player]) => {
        player.score += 10;
        players.set(ws, player);
      });
      broadcast({ type: 'winner', message: `Multiple players guessed "${guess}"! Each gets 10 points.` });
    }
  });

  players.forEach(player => {
    player.guess = '';
  });

  updateLeaderboard();

  setTimeout(() => {
    round++;
    startRound();
  }, 5000);
}

function updateLeaderboard() {
  const leaderboard = Array.from(players.values())
    .sort((a, b) => b.score - a.score)
    .map(p => ({ name: p.name, score: p.score }));

  broadcast({ type: 'leaderboard', leaderboard });
}

wss.on('connection', (ws) => {
  console.log('New player connected');

  ws.on('message', (message) => {
    const data = JSON.parse(message);

    if (data.type === 'join') {
      players.set(ws, { name: data.name, score: 0, guess: '' });
      broadcast({ type: 'notification', message: `${data.name} has joined the game!` });

      if (players.size >= 2 && gameState === 'waiting') {
        startRound();
      }
    } else if (data.type === 'guess' && gameState === 'inProgress') {
      const player = players.get(ws);

      if (data.guess.length !== 5 || !validWords.includes(data.guess.toLowerCase())) {
        ws.send(JSON.stringify({ type: 'error', message: 'Invalid guess. Must be a valid 5-letter word.' }));
        return;
      }

      player.guess = data.guess.toLowerCase();
      players.set(ws, player);
      broadcast({ type: 'notification', message: `${player.name} has made a guess.` });


      updateLeaderboard();
    }
  });

  ws.on('close', () => {
    const player = players.get(ws);
    if (player) {
      players.delete(ws);
      broadcast({ type: 'notification', message: `${player.name} has left the game.` });

      if (players.size < 2 && gameState !== 'waiting') {
        gameState = 'waiting';
        broadcast({ type: 'notification', message: 'Game paused. Waiting for more players.' });
      }
    }
  });
});

app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
