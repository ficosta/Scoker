# Touch Soccer Field

A touchscreen-enabled React application for positioning soccer players on a field. Players can be dragged around the field, and their positions are sent via WebSocket in real-time.

## Features

- Drag and drop players on a soccer field
- Touch and mouse support
- Two teams (Red and Blue)
- Real-time WebSocket updates
- Simple, responsive UI using Material-UI

## Prerequisites

- Node.js (v18 or higher recommended)
- A WebSocket server running on `ws://localhost:3000`

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Usage

1. Start your WebSocket server on `ws://localhost:3000`
2. Run the app with `npm run dev`
3. Click "Add Red Player" or "Add Blue Player" to add players to the field
4. Drag players around the field - their positions will be sent to the WebSocket server
5. Click "Clear All" to remove all players

## WebSocket Protocol

When a player is moved, the following message is sent to the WebSocket server:

```json
{
  "type": "PLAYER_MOVE",
  "data": {
    "playerId": "player-123...",
    "team": "red",
    "x": 50.5,
    "y": 35.2,
    "timestamp": 1699876543210
  }
}
```

- `x` and `y` are percentages (0-100) of the field dimensions
- `team` is either "red" or "blue"
- `timestamp` is the Unix timestamp in milliseconds

## Project Structure

```
src/
  components/
    Player.tsx          - Draggable player component
    PlayerControls.tsx  - UI controls for adding/removing players
    SoccerField.tsx     - Field background and player container
  hooks/
    useWebSocket.ts     - WebSocket connection management
  types/
    player.ts           - TypeScript interfaces
  App.tsx              - Main application component
  main.tsx             - Application entry point
```

## Technology Stack

- React 19
- TypeScript
- Material-UI v7
- Vite
- WebSocket API

## Notes

- The field image is located at `public/field.jpg`
- Players are represented as colored circles (red or blue)
- The WebSocket connection will automatically attempt to reconnect if disconnected
- Connection status is shown in the controls panel
