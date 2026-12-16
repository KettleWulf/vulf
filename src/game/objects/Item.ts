import { useGameStore } from "../store/gameStore";
import { InteractableObject } from "./InteractableObject";

export class Item extends InteractableObject {
  public itemId: string;
  public collected: boolean = false;

  constructor(
    id: string,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number,
    itemId: string,
  ) {
    super(id, x, y, width, height, color);
    this.itemId = itemId;
  }

  interact(): string {
    if (this.collected) return "";
    this.collected = true;
    useGameStore.getState().addItems([this.itemId]);

    console.log(
      `Player inventory: ${useGameStore.getState().inventory.join(", ")}`,
    );
    return `Collected item: ${this.itemId}`;
  }
}
