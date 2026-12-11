import Phaser from 'phaser';
import { phaserBridge, type RoomObjectId } from '../bridge';

interface RoomObjectPlacement {
  id: RoomObjectId;
  textureKey: string;
  x: number;
  y: number;
  glowRx: number;
  glowRy: number;
}

const ROOM_OBJECTS: ReadonlyArray<RoomObjectPlacement> = [
  { id: 'window', textureKey: 'obj-window', x: 150, y: 300, glowRx: 112, glowRy: 192 },
  { id: 'clock', textureKey: 'obj-clock', x: 360, y: 165, glowRx: 64, glowRy: 74 },
  { id: 'mirror', textureKey: 'obj-mirror', x: 560, y: 245, glowRx: 88, glowRy: 122 },
  { id: 'bookshelf', textureKey: 'obj-bookshelf', x: 115, y: 785, glowRx: 98, glowRy: 235 },
  { id: 'door', textureKey: 'obj-door', x: 615, y: 680, glowRx: 84, glowRy: 262 },
  { id: 'desk', textureKey: 'obj-desk', x: 165, y: 1105, glowRx: 132, glowRy: 84 },
  { id: 'candle', textureKey: 'obj-candle', x: 278, y: 975, glowRx: 48, glowRy: 64 },
  { id: 'photograph', textureKey: 'obj-photograph', x: 595, y: 1055, glowRx: 68, glowRy: 64 },
];

export class RoomScene extends Phaser.Scene {
  private unsubscribers: Array<() => void> = [];
  private inputLocked = false;
  private tapTimestamps: number[] = [];

  constructor() {
    super({ key: 'Room' });
  }

  create(): void {
    this.add.image(360, 640, 'room-bg');

    // Window rain particles masked inside the gothic window pane
    const rainEmitter = this.add.particles(0, 0, 'rain-drop', {
      x: { min: 70, max: 230 },
      y: 135,
      lifespan: 820,
      speedY: { min: 340, max: 490 },
      speedX: { min: -36, max: -14 },
      alpha: { start: 0.45, end: 0.05 },
      scaleY: { min: 0.85, max: 1.4 },
      frequency: 26,
      quantity: 1,
    });

    const maskGfx = this.make.graphics({}, false);
    maskGfx.fillStyle(0xffffff);
    maskGfx.fillCircle(150, 222, 76);
    maskGfx.fillRect(74, 222, 152, 238);
    rainEmitter.setMask(maskGfx.createGeometryMask());

    // Place clickable room objects
    const objectImages = new Map<RoomObjectId, Phaser.GameObjects.Image>();

    for (let i = 0; i < ROOM_OBJECTS.length; i++) {
      const item = ROOM_OBJECTS[i];
      const glow = this.add.graphics();
      glow.fillStyle(0xe8b86a, 0.24);
      glow.fillEllipse(item.x, item.y, item.glowRx * 2, item.glowRy * 2);
      glow.setBlendMode(Phaser.BlendModes.ADD);
      glow.setAlpha(0);

      const sprite = this.add.image(item.x, item.y, item.textureKey);
      sprite.setInteractive({ useHandCursor: true });
      objectImages.set(item.id, sprite);

      sprite.on('pointerover', () => {
        if (this.inputLocked) return;
        this.tweens.add({ targets: glow, alpha: 0.65, duration: 180 });
      });

      sprite.on('pointerout', () => {
        this.tweens.add({ targets: glow, alpha: 0, duration: 220 });
      });

      sprite.on('pointerdown', () => {
        this.recordTap();
        if (this.inputLocked) return;
        this.tweens.add({
          targets: glow,
          alpha: 1,
          duration: 110,
          yoyo: true,
        });
        phaserBridge.fromPhaser.emit('objectClicked', item.id);
      });
    }

    // Candle flame ambient glow
    const candleAura = this.add.graphics();
    candleAura.fillStyle(0xe8b86a, 0.26);
    candleAura.fillCircle(278, 944, 68);
    candleAura.setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({
      targets: candleAura,
      alpha: { from: 0.55, to: 1 },
      scaleX: { from: 0.94, to: 1.07 },
      scaleY: { from: 0.94, to: 1.08 },
      duration: 950,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Character silhouette placeholder
    const character = this.add.image(365, 815, 'char-silhouette');
    character.setInteractive({ useHandCursor: true });
    this.tweens.add({
      targets: character,
      y: 810,
      duration: 2800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    character.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.recordTap();
      if (this.inputLocked) return;
      const relY = pointer.y - (character.y - character.displayHeight / 2);
      const zone = relY < 245 ? 'face' : relY < 370 ? 'necklace' : 'body';
      phaserBridge.fromPhaser.emit('characterClicked', zone);
    });

    // Subtle floating dust motes
    this.add.particles(0, 0, 'dust-mote', {
      x: { min: 40, max: 680 },
      y: { min: 140, max: 1120 },
      lifespan: 5500,
      speedY: { min: -14, max: -4 },
      speedX: { min: -6, max: 6 },
      alpha: { start: 0, end: 0.22 },
      scale: { start: 0.4, end: 0.9 },
      frequency: 450,
      quantity: 1,
    });

    // Soft gothic vignette frame
    const vignette = this.add.graphics();
    vignette.lineStyle(44, 0x07060a, 0.52);
    vignette.strokeRect(0, 0, 720, 1280);

    // Bridge subscriptions
    this.unsubscribers.push(
      phaserBridge.toPhaser.on('inputLocked', (locked) => {
        this.inputLocked = locked;
      }),
      phaserBridge.toPhaser.on('objectsState', (state) => {
        if (!state.available) return;
        objectImages.forEach((img, id) => {
          const isAvail = state.available?.[id];
          if (typeof isAvail === 'boolean') {
            img.setVisible(isAvail);
            if (isAvail) {
              img.setInteractive({ useHandCursor: true });
            } else {
              img.disableInteractive();
            }
          }
        });
      })
    );

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      for (let i = 0; i < this.unsubscribers.length; i++) {
        this.unsubscribers[i]();
      }
      this.unsubscribers = [];
    });

    phaserBridge.fromPhaser.emit('sceneReady', true);
  }

  private recordTap(): void {
    const now = Date.now();
    this.tapTimestamps.push(now);
    this.tapTimestamps = this.tapTimestamps.filter((t) => now - t <= 3000);
    if (this.tapTimestamps.length >= 5) {
      const count = this.tapTimestamps.length;
      this.tapTimestamps = [];
      phaserBridge.fromPhaser.emit('rapidTaps', count);
    }
  }
}
