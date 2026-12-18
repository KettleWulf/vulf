import { Application, Graphics, Text } from "pixi.js";
import { useEffect, useRef, useState } from "react";
import { getDistance, isColliding, tryMove } from "./systems/collisions";
import { Player } from "./objects/Player";
import { setKeys } from "./systems/controls";
import { InteractableObject } from "./objects/InteractableObject";
import type { GameObject } from "./objects/GameObject";
import { Item } from "./objects/Item";
import { Passage } from "./objects/Passage";
import { rooms } from "./rooms/rooms";
import type { RoomId } from "./rooms/rooms";
import type { Position } from "./systems/movement";
import { useGameStore } from "./store/gameStore";

const startPosition: Position = { x: 400, y: 300 };

export const Canvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const inventoryRef = useRef(false);
  const inventory = useGameStore((state) => state.inventory);

  const toggleInventory = () => {
    inventoryRef.current = !inventoryRef.current;
    setIsInventoryOpen(inventoryRef.current);
  };

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const app = new Application();
    let disposed = false;

    const controller = new AbortController();

    const initGame = async () => {
      await app.init({
        width: 800,
        height: 600,
        backgroundColor: 0x242424,
      });

      if (disposed) {
        app.destroy();
        return;
      }

      const graphics = new Map<GameObject, Graphics>();

      const player = new Player("player", 400, 300, 30, 30, 0x00ff00, true);
      const playerGraphic = new Graphics();
      playerGraphic.rect(0, 0, player.width, player.height);
      playerGraphic.fill(player.color);
      playerGraphic.position.set(player.x, player.y);

      const feedbackText = new Text({
        text: "",
        style: {
          fontSize: 20,
          fill: 0xffffff,
        },
      });

      feedbackText.position.set(10, 10);

      const feedbackDuration = 3000;
      let feedbackTimeLeft = 0;

      const roomState = {
        currentRoom: rooms["room1"],
        obstacles: [] as GameObject[],
        interactables: [] as InteractableObject[],
        passages: [] as Passage[],
      };

      const loadRoom = (roomId: RoomId, position: Position) => {
        for (const graphic of graphics.values()) {
          graphic.destroy();
        }

        graphics.clear();

        roomState.currentRoom = rooms[roomId];

        player.x = position.x;
        player.y = position.y;

        roomState.currentRoom.objects.forEach((object) => {
          const graphic = new Graphics();

          graphic.rect(0, 0, object.width, object.height);
          graphic.fill(object.color);
          graphic.position.set(object.x, object.y);

          app.stage.addChild(graphic);

          graphics.set(object, graphic);
        });

        roomState.obstacles = roomState.currentRoom.objects.filter(
          (object) => object.collidable,
        );
        roomState.interactables = roomState.currentRoom.objects.filter(
          (object) => object instanceof InteractableObject,
        );
        roomState.passages = roomState.currentRoom.objects.filter(
          (object) => object instanceof Passage,
        );

        app.stage.addChild(playerGraphic);
        app.stage.addChild(feedbackText);
      };

      const checkRoomTransition = () => {
        const center = {
          x: player.x + player.width / 2,
          y: player.y + player.height / 2,
        };

        const offCanvas =
          center.x <= 0 ||
          center.x >= app.screen.width ||
          center.y <= 0 ||
          center.y >= app.screen.height;

        if (!offCanvas) return;

        const passage = roomState.passages.find(
          (passage) => !passage.locked && isColliding(player, passage),
        );

        if (!passage) return;

        loadRoom(passage.destinationRoomId, passage.destinationPosition);
      };

      loadRoom(roomState.currentRoom.id, startPosition);

      const { keys, justPressed } = setKeys(controller.signal);

      app.ticker.add((ticker) => {
        const speed = player.speed * ticker.deltaTime;
        if (!inventoryRef.current) {
          if (keys.has("w")) {
            tryMove(
              player.y - speed,
              "y",
              player,
              roomState.obstacles,
              roomState.passages,
            );
          }

          if (keys.has("s")) {
            tryMove(
              player.y + speed,
              "y",
              player,
              roomState.obstacles,
              roomState.passages,
            );
          }

          if (keys.has("a")) {
            tryMove(
              player.x - speed,
              "x",
              player,
              roomState.obstacles,
              roomState.passages,
            );
          }

          if (keys.has("d")) {
            tryMove(
              player.x + speed,
              "x",
              player,
              roomState.obstacles,
              roomState.passages,
            );
          }

          if (justPressed.has("e")) {
            const nearby = roomState.interactables.filter((object) =>
              isColliding(player, object.actionArea),
            );

            const target = nearby.reduce<InteractableObject | null>(
              (closest, object) => {
                if (
                  !closest ||
                  getDistance(player, object) < getDistance(player, closest)
                ) {
                  return object;
                }

                return closest;
              },
              null,
            );

            if (target) {
              const msg = target.interact(player);

              feedbackText.text = msg;
              feedbackTimeLeft = feedbackDuration;
            }
          }
        }

        if (justPressed.has("i")) {
          toggleInventory();
        }

        roomState.currentRoom.objects.forEach((object) => {
          if (object instanceof Item) {
            const graphic = graphics.get(object);

            if (graphic) {
              graphic.visible = !object.collected;
            }
          }
        });

        checkRoomTransition();

        if (feedbackTimeLeft > 0) {
          feedbackTimeLeft -= ticker.deltaMS;

          if (feedbackTimeLeft <= 0) {
            feedbackText.text = "";
            feedbackTimeLeft = 0;
          }
        }

        playerGraphic.position.set(player.x, player.y);

        justPressed.clear();
      });

      container.appendChild(app.canvas);
    };

    void initGame();

    return () => {
      disposed = true;
      controller.abort();

      if (app.renderer) {
        app.destroy();
      }
    };
  }, []);

  return (
    <div className="relative w-fit">
      <div ref={containerRef} />

      <button
        type="button"
        onClick={toggleInventory}
        className="absolute top-4 right-4 rounded bg-stone-800 p-3 text-white"
        aria-label="Toggle inventory"
      >
        Bag
      </button>

      {isInventoryOpen && (
        <div className="absolute top-16 right-4 z-10 w-64 rounded border border-stone-600 bg-stone-900 p-4 text-white shadow-xl">
          {inventory.length === 0 ? (
            <p className="text-sm text-stone-400">Your bag is empty.</p>
          ) : (
            <ul className="space-y-2">
              {inventory.map((item, index) => (
                <li key={`${item}-${index}`} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
