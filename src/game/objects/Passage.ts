import { InteractableObject } from "./InteractableObject";
import type { Player } from "./Player";

export class Passage extends InteractableObject {
  public locked: boolean;
  public requiredItemId: string;
  public destinationRoomId: string;
  public destinationPosition: {
    x: number;
    y: number;
  };

  constructor(
    id: string,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number,
    collidable: boolean,
    locked: boolean,
    requiredItemId: string,
    destinationRoomId: string,
    destinationPosition: { x: number; y: number },
  ) {
    super(id, x, y, width, height, color, collidable);

    this.locked = locked;
    this.requiredItemId = requiredItemId;
    this.destinationRoomId = destinationRoomId;
    this.destinationPosition = destinationPosition;
  }

  interact(player: Player): void {
    if (player.inventory.includes(this.requiredItemId)) {
      this.locked = false;
      console.log(`Unlocked passage: ${this.id}`);
    } else {
      console.log(`Locked`);
    }
  }
}
