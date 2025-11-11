export type TeamColor = 'red' | 'blue';

export interface Player {
  id: string;
  team: TeamColor;
  x: number; // percentage of field width (0-100)
  y: number; // percentage of field height (0-100)
}

export interface PlayerMoveEvent {
  playerId: string;
  team: TeamColor;
  x: number;
  y: number;
  timestamp: number;
}
