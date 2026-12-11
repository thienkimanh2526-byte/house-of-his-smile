import Phaser from 'phaser';
import { addSvgTexture } from '../art/svgToTexture';
import {
  BOOKSHELF_SVG,
  CANDLE_SVG,
  CHARACTER_PLACEHOLDER_SVG,
  CLOCK_SVG,
  DESK_SVG,
  DOOR_SVG,
  MIRROR_SVG,
  PHOTOGRAPH_SVG,
  ROOM_BACKGROUND_SVG,
  WINDOW_SVG,
} from '../art/roomSvg';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'Boot' });
  }

  create(): void {
    const entries: Array<[string, string]> = [
      ['room-bg', ROOM_BACKGROUND_SVG],
      ['obj-window', WINDOW_SVG],
      ['obj-clock', CLOCK_SVG],
      ['obj-mirror', MIRROR_SVG],
      ['obj-bookshelf', BOOKSHELF_SVG],
      ['obj-door', DOOR_SVG],
      ['obj-desk', DESK_SVG],
      ['obj-candle', CANDLE_SVG],
      ['obj-photograph', PHOTOGRAPH_SVG],
      ['char-silhouette', CHARACTER_PLACEHOLDER_SVG],
    ];

    void Promise.all(entries.map(([key, svg]) => addSvgTexture(this, key, svg)))
      .then(() => {
        if (!this.textures.exists('rain-drop')) {
          const rainGfx = this.add.graphics();
          rainGfx.fillStyle(0xb9c7e6, 0.75);
          rainGfx.fillRect(0, 0, 2, 14);
          rainGfx.generateTexture('rain-drop', 2, 14);
          rainGfx.destroy();
        }

        if (!this.textures.exists('dust-mote')) {
          const dustGfx = this.add.graphics();
          dustGfx.fillStyle(0xe8e0d8, 0.65);
          dustGfx.fillCircle(3, 3, 3);
          dustGfx.generateTexture('dust-mote', 6, 6);
          dustGfx.destroy();
        }

        this.scene.start('Room');
      })
      .catch((err) => {
        console.error('BootScene texture load error:', err);
      });
  }
}
