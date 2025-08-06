// Utility functions
function fade(t) {
    return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
    return a + t * (b - a);
}

function grad(hash, x, y) {
    const h = hash & 3;
    const u = h < 2 ? x : y;
    const v = h < 2 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -2.0 * v : 2.0 * v);
}

// Permutation table
const p = new Uint8Array(512);
const perm = new Uint8Array(256);
for (let i = 0; i < 256; i++) perm[i] = i;
for (let i = 0; i < 256; i++) {
    const j = Math.floor(Math.random() * 256);
    [perm[i], perm[j]] = [perm[j], perm[i]];
    p[i] = p[i + 256] = perm[i];
}

// Perlin Noise function
export function PerlinNoise2D(x, y) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;

    x -= Math.floor(x);
    y -= Math.floor(y);

    const u = fade(x);
    const v = fade(y);

    const aa = p[p[X] + Y];
    const ab = p[p[X] + Y + 1];
    const ba = p[p[X + 1] + Y];
    const bb = p[p[X + 1] + Y + 1];

    const gradAA = grad(aa, x, y);
    const gradBA = grad(ba, x - 1, y);
    const gradAB = grad(ab, x, y - 1);
    const gradBB = grad(bb, x - 1, y - 1);

    const lerpX1 = lerp(gradAA, gradBA, u);
    const lerpX2 = lerp(gradAB, gradBB, u);

    return lerp(lerpX1, lerpX2, v);
}
