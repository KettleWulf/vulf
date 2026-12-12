import { GameObject } from "../objects/GameObject";
import { Item } from "../objects/Item";
import { Passage } from "../objects/Passage";
import type { Room } from "./rooms";

export const room1: Room = {
  id: "room1",
  objects: [
    new GameObject("floor", 0, 0, 800, 600, 0x64513d, false),

    new GameObject("wall-north", 0, 0, 850, 150, 0x654321, true),

    new GameObject("wall-south", 0, 580, 800, 20, 0x654321, true),

    new GameObject("wall-east", 780, 0, 20, 600, 0x654321, true),

    new GameObject("wall-west", 0, 0, 20, 600, 0x654321, true),

    new Passage(
      "door-west",
      0,
      400,
      20,
      50,
      0x652121,
      true,
      "room2",
      { x: 750, y: 400 },
      true,
      "silver-key",
    ),

    new Passage(
      "door-north",
      400,
      0,
      50,
      150,
      0x652121,
      true,
      "room2",
      { x: 400, y: 500 },
      true,
      "bronze-key",
    ),

    new Item("key", 350, 350, 20, 20, 0xffff00, "silver-key"),
  ],
};
