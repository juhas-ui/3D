import * as THREE from 'three';

export function createGraphicTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Sky Gradient (Deep blue -> orange -> yellow)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 600);
  skyGrad.addColorStop(0, '#1e1b4b');
  skyGrad.addColorStop(0.4, '#ea580c');
  skyGrad.addColorStop(1, '#facc15');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 1024, 600);

  // Field Ground
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 600, 1024, 424);

  // Sunflower Details
  for (let x = 40; x < 1024; x += 80) {
    for (let y = 650; y < 1000; y += 80) {
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.flipY = false;
  return texture;
}