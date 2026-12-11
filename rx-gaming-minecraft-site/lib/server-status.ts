export type ServerStatus = {
  online: boolean | null;
  playersOnline?: number;
  maxPlayers?: number;
  playerNames?: string[];
};
