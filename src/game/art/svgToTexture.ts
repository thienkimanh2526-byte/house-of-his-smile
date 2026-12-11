import type Phaser from 'phaser';

export function addSvgTexture(
  scene: Phaser.Scene,
  key: string,
  svg: string
): Promise<void> {
  if (scene.textures.exists(key)) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

    img.onload = () => {
      const finalize = () => {
        if (!scene.textures.exists(key)) {
          scene.textures.addImage(key, img);
        }
        resolve();
      };
      if (typeof img.decode === 'function') {
        img.decode().then(finalize, finalize);
      } else {
        finalize();
      }
    };

    img.onerror = () => {
      reject(new Error(`Failed to decode SVG texture: ${key}`));
    };

    img.src = encoded;
  });
}
