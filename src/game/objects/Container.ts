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

  interact(player: Player): string {
    if (this.contents.length === 0) {
      return `Container ${this.id} is empty.`;
    }

    if (this.locked && !player.inventory.includes(this.requiredItem ?? "")) {
      return `${this.id} is locked.`;
    }

    this.locked = false;

    const foundItems = this.contents.join(", ");
    player.inventory.push(...this.contents);
    this.contents = [];

    return `You found: ${foundItems}`;
  }
}
