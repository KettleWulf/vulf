import type { RoomId } from "../rooms/rooms";
import type { Position } from "../systems/movement";
import { InteractableObject } from "./InteractableObject";
import { useGameStore } from "../store/gameStore";

export class Passage extends InteractableObject {
  public locked: boolean;
  public requiredItemId: string | null;
  public destinationRoomId: RoomId;
  public destinationPosition: Position;

  constructor(
    id: string,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number,
    collidable: boolean,
    destinationRoomId: RoomId,
    destinationPosition: Position,
    locked: boolean = false,
    requiredItemId: string | null = null,
  ) {
    super(id, x, y, width, height, color, collidable);

    this.locked = locked;
    this.requiredItemId = requiredItemId;
    this.destinationRoomId = destinationRoomId;
    this.destinationPosition = destinationPosition;
  }

  interact(): string {
    if (this.locked) {
      if (
        this.requiredItemId === null ||
        useGameStore.getState().inventory.includes(this.requiredItemId)
      ) {
        this.locked = false;
        return `Unlocked passage: ${this.id}`;
      } else {
        return `Locked`;
      }
    }

    return "";
  }
}
