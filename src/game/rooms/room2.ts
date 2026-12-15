import { Container } from "../objects/Container";
import { GameObject } from "../objects/GameObject";
import { Item } from "../objects/Item";
import { Passage } from "../objects/Passage";
import type { Room } from "./rooms";

export const room2: Room = {
  id: "room2",
  objects: [
    new GameObject("floor", 0, 0, 800, 600, 0x64513d, false),

    new GameObject("wall-north", 0, 0, 850, 150, 0x654321, true),

    new GameObject("wall-south", 0, 580, 800, 20, 0x654321, true),

    new GameObject("wall-east", 780, 0, 20, 600, 0x654321, true),

    new GameObject("wall-west", 0, 0, 20, 600, 0x654321, true),

    new Container("chest", 400, 300, 50, 50, 0x8b4513, true, "bronze-key", [
      "gold-coin",
      "silver-coin",
    ]),

    new Container("chest2", 400, 200, 50, 50, 0x8b4513, true, "bronze-key", [
      "gold-statue",
      "silver-statue",
    ]),

    new Passage("door-east", 780, 400, 20, 50, 0x652121, true, "room1", {
      x: 750,
      y: 400,
    }),

    new Item("key", 350, 350, 20, 20, 0xffff00, "bronze-key"),
  ],
};
