import type { GameObject } from "../objects/GameObject";
import { room1 } from "./room1";
import { room2 } from "./room2";

export const rooms = { room1, room2 };

export type RoomId = keyof typeof rooms;

export type Room = {
  id: RoomId;
  objects: GameObject[];
};
