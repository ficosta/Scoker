import { Box, Button, Typography, Chip } from '@mui/material';
import { TeamColor } from '../types/player';

interface PlayerControlsProps {
  onAddPlayer: (team: TeamColor) => void;
  onClearPlayers: () => void;
  playerCount: { red: number; blue: number };
  isConnected: boolean;
}

export const PlayerControls = ({
  onAddPlayer,
  onClearPlayers,
  playerCount,
  isConnected,
}: PlayerControlsProps) => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 16,
        left: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: 2,
        borderRadius: 2,
        boxShadow: 3,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        minWidth: 200,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 'bold' }}>
          Controls
        </Typography>
        <Chip
          label={isConnected ? 'Connected' : 'Disconnected'}
          color={isConnected ? 'success' : 'error'}
          size="small"
        />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button
          variant="contained"
          onClick={() => onAddPlayer('red')}
          sx={{
            backgroundColor: '#f44336',
            '&:hover': {
              backgroundColor: '#d32f2f',
            },
          }}
        >
          Add Red Player ({playerCount.red})
        </Button>

        <Button
          variant="contained"
          onClick={() => onAddPlayer('blue')}
          sx={{
            backgroundColor: '#2196f3',
            '&:hover': {
              backgroundColor: '#1976d2',
            },
          }}
        >
          Add Blue Player ({playerCount.blue})
        </Button>

        <Button
          variant="outlined"
          onClick={onClearPlayers}
          color="error"
          disabled={playerCount.red + playerCount.blue === 0}
        >
          Clear All
        </Button>
      </Box>
    </Box>
  );
};
