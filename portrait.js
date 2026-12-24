// Portrait-specific coordinates measured against the original photo pixels.
// The source images remain unchanged; framing and masking happen only in the canvas.
(function () {
  function createPortrait({ src, crop, outline, eyes, face, body, wind }) {
    const [left, top, width, height] = crop;
    const normalize = ([x, y]) => [(x - left) / width, (y - top) / height];
    return {
      src, crop, outline,
      settings: {
        eyes: eyes.map(([x, y, w, h]) => ({
          x: (x - left) / width, y: (y - top) / height, w: w / width, h: h / height
        })),
        face: { x: (face[0] - left) / width, y: (face[1] - top) / height,
          w: face[2] / width, h: face[3] / height },
        body: body.map(poly => poly.map(normalize)),
        wind, hand: [], fingers: [], silhouette: true
      }
    };
  }

  window.PORTRAITS = [
    createPortrait({
      src: "assets/photo-1.webp",
      crop: [170, 265, 680, 990],
      outline: [[170,1255],[170,956],[210,891],[270,858],[332,835],[364,794],
        [376,740],[352,692],[334,628],[325,566],[307,526],[310,476],[322,451],
        [341,413],[354,372],[400,330],[451,310],[502,306],[550,315],[593,340],
        [626,377],[643,420],[660,450],[665,493],[660,552],[647,614],[629,668],
        [601,714],[592,766],[610,820],[659,842],[724,860],[783,893],[828,940],
        [850,985],[850,1255]],
      eyes: [[435,519,79,42],[574,517,72,39]],
      face: [491,552,173,226],
      body: [[[170,885],[355,810],[610,817],[850,903],[850,1255],[170,1255]]],
      wind: { x: 0.45, y: -0.12 }
    }),
    createPortrait({
      src: "assets/photo-2.webp?v=2",
      // The new source is a genuine transparent cutout; do not clip its outline.
      crop: [0, 170, 1080, 1770],
      outline: null,
      eyes: [[557,765,113,66],[750,718,85,62]],
      face: [594,832,264,385],
      body: [[[158,1230],[440,1310],[684,1260],[1080,1530],[1080,1940],[0,1940],[0,1450]]],
      wind: { x: -0.8, y: -0.12 }
    })
  ];
})();
