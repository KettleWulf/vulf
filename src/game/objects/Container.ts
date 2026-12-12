import { InteractableObject } from "./InteractableObject";
import type { Player } from "./Player";

export class Container extends InteractableObject {
  public locked: boolean;
  public requiredItem: string | null;
  public contents: string[];

  constructor(
    id: string,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number,
    locked: boolean = false,
    requiredItem: string | null = null,
    contents: string[] = [],
  ) {
    super(id, x, y, width, height, color, true);
    this.locked = locked;
    this.requiredItem = requiredItem;
    this.contents = contents;
  }

  interact(player: Player): void {
    if (this.contents.length === 0) {
      console.log(`Container ${this.id} is empty.`);
      return;
    }

    if (
      this.requiredItem === null ||
      player.inventory.includes(this.requiredItem)
    ) {
      this.locked = false;
      console.log(`Unlocked container: ${this.id}`);
    }

    if (!this.locked) {
      player.inventory.push(...this.contents);
      console.log(
        `Player ${player.id} opened container ${this.id} and found: ${this.contents.join(", ")}`,
      );
      this.contents = [];
      return;
    }
  }
}
