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
      src: "assets/photo-2.webp",
      crop: [0, 104, 691, 1125],
      outline: [[0,1229],[0,412],[27,373],[46,290],[88,232],[143,191],[198,161],
        [256,148],[316,151],[368,168],[418,201],[452,238],[475,284],[487,330],
        [503,387],[510,426],[524,467],[537,505],[548,548],[546,584],[533,621],
        [514,665],[504,712],[479,748],[439,768],[430,790],[462,815],[508,840],
        [551,866],[594,904],[634,946],[666,1003],[691,1045],[691,1229]],
      eyes: [[350,485,81,46],[481,452,53,43]],
      face: [379,493,162,250],
      body: [[[95,760],[201,827],[430,791],[691,930],[691,1229],[0,1229],[0,925]]],
      wind: { x: -0.8, y: -0.12 }
    })
  ];
})();
