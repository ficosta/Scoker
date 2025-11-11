import { Box } from '@mui/material';
import { Player as PlayerType } from '../types/player';
import { Player } from './Player';

interface SoccerFieldProps {
  players: PlayerType[];
  onPlayerMove: (id: string, x: number, y: number) => void;
}

export const SoccerField = ({ players, onPlayerMove }: SoccerFieldProps) => {
  return (
    <Box
      id="soccer-field"
      sx={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundImage: 'url(/field.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      {players.map((player) => (
        <Player
          key={player.id}
          player={player}
          onMove={onPlayerMove}
        />
      ))}
    </Box>
  );
};
