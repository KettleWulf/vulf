import type { RoomId } from "../rooms/rooms";
import type { Position } from "../systems/movement";
import { InteractableObject } from "./InteractableObject";
import type { Player } from "./Player";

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

  interact(player: Player): void {
    if (
      this.requiredItemId === null ||
      player.inventory.includes(this.requiredItemId)
    ) {
      this.locked = false;
      console.log(`Unlocked passage: ${this.id}`);
    } else {
      console.log(`Locked`);
    }
  }
}
