import { useState, useCallback } from 'react';
import { CssBaseline, Box } from '@mui/material';
import { SoccerField } from './components/SoccerField';
import { PlayerControls } from './components/PlayerControls';
import { Player, TeamColor } from './types/player';
import { useWebSocket } from './hooks/useWebSocket';

function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const { isConnected, sendPlayerMove } = useWebSocket();

  const addPlayer = useCallback((team: TeamColor) => {
    const newPlayer: Player = {
      id: `player-${Date.now()}-${Math.random()}`,
      team,
      x: 50, // Center of field
      y: 50,
    };
    setPlayers((prev) => [...prev, newPlayer]);
  }, []);

  const clearPlayers = useCallback(() => {
    setPlayers([]);
  }, []);

  const handlePlayerMove = useCallback(
    (id: string, x: number, y: number) => {
      setPlayers((prev) => {
        const player = prev.find((p) => p.id === id);
        if (player) {
          sendPlayerMove({
            playerId: id,
            team: player.team,
            x,
            y,
            timestamp: Date.now(),
          });
        }
        return prev.map((p) => (p.id === id ? { ...p, x, y } : p));
      });
    },
    [sendPlayerMove]
  );

  const playerCount = {
    red: players.filter((p) => p.team === 'red').length,
    blue: players.filter((p) => p.team === 'blue').length,
  };

  return (
    <Box sx={{ margin: 0, padding: 0, overflow: 'hidden' }}>
      <CssBaseline />
      <SoccerField players={players} onPlayerMove={handlePlayerMove} />
      <PlayerControls
        onAddPlayer={addPlayer}
        onClearPlayers={clearPlayers}
        playerCount={playerCount}
        isConnected={isConnected}
      />
    </Box>
  );
}

export default App;
