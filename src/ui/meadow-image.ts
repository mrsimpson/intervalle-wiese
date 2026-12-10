// The meadow as a picture (PNG) that the learner can keep, for example as a background. It is drawn on an offscreen
// canvas from the same blossoms as the screen, so it needs no network and nothing leaves the device.
import type { Bloom } from "../core/index.ts";
import { blossomOf } from "../data/blossoms.ts";

const PIXELS = 1600;

/** The meadow with its blossoms as a PNG; `size` is the side of the meadow in its own units. */
export async function meadowImage(blooms: readonly Bloom[], size: number): Promise<Blob> {
  const canvas = new OffscreenCanvas(PIXELS, PIXELS);
  const context = canvas.getContext("2d");
  if (context === null) throw new Error("no canvas");
  const unit = PIXELS / size;
  context.fillStyle = "#2f6a3a";
  context.fillRect(0, 0, PIXELS, PIXELS);
  context.fillStyle = "#3a7d44";
  for (const [x, y, r] of [
    [18, 22, 14],
    [82, 30, 18],
    [30, 84, 16],
    [80, 80, 12],
  ] as const) {
    context.beginPath();
    context.arc(x * (size / 100) * unit, y * (size / 100) * unit, r * (size / 100) * unit, 0, 2 * Math.PI);
    context.fill();
  }
  for (const bloom of blooms) {
    const blossom = blossomOf(bloom.kind);
    context.save();
    context.translate(bloom.x * unit, bloom.y * unit);
    context.rotate((bloom.turn * Math.PI) / 180);
    if (blossom.glow !== undefined) {
      context.globalAlpha = 0.35;
      context.fillStyle = blossom.glow;
      context.beginPath();
      context.arc(0, 0, 22 * unit, 0, 2 * Math.PI);
      context.fill();
      context.globalAlpha = 1;
    }
    for (const layer of blossom.layers) {
      context.fillStyle = layer.color;
      for (let petal = 0; petal < layer.count; petal++) {
        context.save();
        context.rotate(((layer.offset ?? 0) + (petal * 360) / layer.count) * (Math.PI / 180));
        context.beginPath();
        context.ellipse(
          0,
          (-layer.length / 2) * unit,
          (layer.width / 2) * unit,
          (layer.length / 2) * unit,
          0,
          0,
          2 * Math.PI,
        );
        context.fill();
        context.restore();
      }
    }
    context.fillStyle = blossom.heart.color;
    context.beginPath();
    context.arc(0, 0, blossom.heart.radius * unit, 0, 2 * Math.PI);
    context.fill();
    context.restore();
  }
  return canvas.convertToBlob({ type: "image/png" });
}
