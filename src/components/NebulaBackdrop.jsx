/* Deep-space backdrop for the /about constellation section.

   The clouds are generated, not painted: feTurbulence fractal noise is pushed
   through a feColorMatrix whose last row builds an alpha channel out of the
   noise (so the cloud has holes and wisps rather than being a flat wash), while
   the first three rows flood it with one colour. Four of those at different
   frequencies, seeds, tints and soft radial masks stack into something with
   actual formations and dust lanes. No image assets, and the filter result is
   rasterised once - only cheap transforms animate. */

/* x, y, radius, opacity - in the 1440x900 viewBox */
const DUST = [
  [237.5, 620.8, 0.9, 0.35],
  [1214.3, 890.7, 0.7, 0.68],
  [737.9, 454.6, 0.6, 0.67],
  [20.3, 839.5, 0.7, 0.22],
  [1143.0, 209.0, 0.6, 0.61],
  [629.1, 895.8, 1.1, 0.72],
  [886.9, 30.7, 0.6, 0.51],
  [999.2, 583.9, 0.6, 0.19],
  [1067.1, 79.6, 1.1, 0.76],
  [652.5, 496.8, 0.6, 0.43],
  [217.6, 598.6, 0.7, 0.72],
  [338.2, 702.2, 0.6, 0.6],
  [1156.2, 592.2, 1.1, 0.74],
  [1423.9, 63.8, 0.8, 0.48],
  [1190.9, 181.0, 0.6, 0.73],
  [589.8, 328.7, 0.7, 0.49],
  [457.9, 436.0, 0.6, 0.2],
  [134.3, 646.3, 0.7, 0.18],
  [101.0, 539.4, 0.8, 0.32],
  [876.8, 500.8, 0.8, 0.25],
  [964.3, 563.8, 1.1, 0.75],
  [499.1, 537.5, 0.6, 0.33],
  [242.9, 830.8, 0.6, 0.66],
  [539.8, 615.0, 0.9, 0.5],
  [947.5, 217.4, 0.6, 0.78],
  [850.3, 794.9, 0.7, 0.49],
  [960.4, 842.7, 0.6, 0.28],
  [99.8, 724.8, 1.1, 0.64],
  [82.7, 259.2, 1.1, 0.34],
  [417.4, 377.6, 0.6, 0.42],
  [1253.4, 580.9, 0.6, 0.79],
  [1074.0, 431.1, 0.6, 0.27],
  [936.4, 820.3, 0.7, 0.2],
  [305.4, 754.4, 1.1, 0.28],
  [531.0, 695.5, 0.7, 0.54],
  [1223.1, 277.2, 0.8, 0.54],
  [200.6, 648.7, 0.7, 0.6],
  [1373.7, 21.2, 0.8, 0.38],
  [359.7, 860.1, 0.7, 0.34],
  [584.1, 862.8, 0.6, 0.26],
  [136.6, 84.5, 0.5, 0.58],
  [1132.0, 64.7, 0.5, 0.59],
  [182.2, 484.8, 0.6, 0.43],
  [1278.7, 559.1, 0.6, 0.29],
  [544.0, 639.0, 0.8, 0.65],
  [869.6, 454.4, 0.9, 0.66],
  [1138.6, 7.0, 0.7, 0.72],
  [573.0, 510.2, 1.1, 0.62],
  [364.2, 627.1, 0.6, 0.64],
  [352.4, 140.6, 0.9, 0.74],
  [424.8, 452.8, 0.8, 0.48],
  [825.1, 490.9, 0.5, 0.5],
  [1057.8, 870.4, 0.6, 0.36],
  [899.6, 682.0, 0.6, 0.22],
  [1173.2, 879.2, 0.6, 0.22],
  [947.5, 378.2, 1.1, 0.23],
  [105.6, 732.9, 1.1, 0.79],
  [727.3, 852.3, 0.9, 0.58],
  [637.4, 465.7, 0.7, 0.72],
  [101.3, 22.5, 0.9, 0.45],
  [355.8, 633.8, 1.1, 0.43],
  [614.9, 717.9, 0.7, 0.42],
  [701.0, 568.6, 0.9, 0.23],
  [690.8, 442.7, 0.9, 0.55],
  [310.9, 404.8, 0.9, 0.65],
  [962.0, 773.0, 0.9, 0.69],
  [377.6, 433.1, 0.7, 0.42],
  [885.2, 742.4, 0.9, 0.79],
  [9.2, 281.4, 0.6, 0.72],
  [1031.6, 81.6, 0.6, 0.23],
  [435.7, 849.2, 0.9, 0.64],
  [1415.5, 891.8, 0.6, 0.62],
  [296.4, 301.8, 0.9, 0.54],
  [271.9, 73.8, 0.5, 0.38],
  [366.1, 760.8, 0.6, 0.74],
  [730.2, 214.5, 0.9, 0.35],
  [545.8, 846.7, 0.7, 0.43],
  [663.4, 599.2, 0.9, 0.29],
  [553.9, 245.2, 0.6, 0.78],
  [309.9, 315.5, 0.9, 0.76],
  [1014.6, 17.1, 0.8, 0.54],
  [573.3, 397.1, 0.7, 0.33],
  [10.9, 490.0, 0.5, 0.78],
  [274.0, 333.5, 0.5, 0.41],
  [194.3, 712.5, 1.1, 0.45],
  [1210.7, 277.8, 0.7, 0.43],
  [794.7, 202.6, 1.1, 0.69],
  [841.8, 421.0, 1.1, 0.19],
  [838.2, 72.4, 1.1, 0.64],
  [1093.4, 169.5, 0.5, 0.49],
  [758.2, 482.0, 0.7, 0.47],
  [1152.2, 304.2, 0.6, 0.28],
  [414.7, 576.0, 0.5, 0.73],
  [102.3, 60.9, 0.8, 0.24],
  [1192.8, 324.2, 0.6, 0.22],
  [53.5, 445.6, 0.9, 0.67],
  [575.2, 29.2, 0.6, 0.76],
  [775.5, 367.6, 0.9, 0.3],
  [1373.8, 381.1, 0.6, 0.69],
  [307.7, 36.4, 0.6, 0.56],
  [911.5, 578.3, 0.5, 0.62],
  [711.1, 145.8, 1.1, 0.45],
  [27.1, 251.6, 0.5, 0.31],
  [1119.9, 812.5, 0.8, 0.55],
  [160.9, 279.4, 0.6, 0.76],
  [1349.0, 714.5, 0.5, 0.75],
  [249.6, 238.6, 0.5, 0.65],
  [931.5, 145.3, 0.8, 0.49],
  [594.1, 203.7, 0.8, 0.52],
  [1116.8, 666.0, 0.6, 0.74],
  [345.4, 539.4, 0.6, 0.51],
  [1173.6, 326.0, 0.6, 0.8],
  [1312.8, 859.2, 1.1, 0.2],
  [958.2, 189.8, 0.5, 0.31],
  [766.8, 333.3, 0.8, 0.36],
  [232.0, 596.0, 0.8, 0.58],
  [1110.1, 676.2, 0.9, 0.31],
  [265.5, 744.4, 0.6, 0.48],
  [382.3, 484.0, 0.7, 0.31],
  [1136.4, 302.5, 0.7, 0.68],
  [1060.6, 657.8, 0.6, 0.41],
  [566.8, 3.4, 0.9, 0.72],
  [427.1, 749.2, 0.7, 0.3],
  [327.3, 660.7, 1.1, 0.65],
  [968.9, 24.4, 1.1, 0.26],
  [480.6, 318.9, 0.8, 0.57],
  [861.8, 623.7, 1.1, 0.34],
  [150.6, 590.3, 0.9, 0.66],
  [1141.8, 835.3, 0.6, 0.55],
  [479.8, 763.8, 0.9, 0.37],
  [912.5, 131.5, 1.1, 0.76],
  [150.1, 555.4, 0.9, 0.32],
  [298.0, 447.8, 0.9, 0.49],
  [46.3, 810.4, 0.9, 0.5],
  [13.2, 758.5, 0.6, 0.22],
  [1002.7, 372.3, 0.5, 0.65],
  [866.7, 459.9, 0.9, 0.32],
  [1014.3, 439.1, 0.8, 0.78],
  [538.4, 572.6, 0.9, 0.77],
  [205.4, 361.6, 0.7, 0.57],
  [658.0, 462.4, 0.6, 0.45],
  [334.8, 767.0, 0.7, 0.7],
  [1115.6, 812.0, 0.9, 0.23],
  [705.8, 148.6, 1.1, 0.35],
  [997.0, 269.3, 0.5, 0.46],
  [290.7, 9.3, 0.6, 0.71],
  [318.3, 100.6, 0.8, 0.58],
  [905.1, 110.1, 0.5, 0.31],
  [1007.5, 484.8, 0.5, 0.66],
  [316.2, 511.2, 0.6, 0.31],
];

/* percentage-positioned, individually twinkling */
const LIGHTS = [
  { x: 57.4, y: 75.6, r: 2.8, o: 0.85, d: 7.1, dl: 2.8 },
  { x: 94.1, y: 74.6, r: 2, o: 0.94, d: 5.3, dl: 4.0 },
  { x: 6.5, y: 38.4, r: 2.8, o: 0.74, d: 3.6, dl: 4.5 },
  { x: 76.8, y: 25.1, r: 2.4, o: 0.86, d: 5.8, dl: 1.1 },
  { x: 34.7, y: 61.8, r: 2, o: 0.69, d: 7.1, dl: 0.4 },
  { x: 29.6, y: 10.1, r: 2, o: 0.91, d: 4.0, dl: 5.0 },
  { x: 31.9, y: 37.1, r: 2, o: 0.83, d: 5.4, dl: 1.6 },
  { x: 37.9, y: 79.9, r: 2.4, o: 0.76, d: 3.9, dl: 6.8 },
  { x: 22.9, y: 81.5, r: 1.8, o: 0.52, d: 6.3, dl: 4.3 },
  { x: 43.7, y: 71.3, r: 1.6, o: 0.71, d: 4.3, dl: 0.2 },
  { x: 22.6, y: 80.2, r: 2, o: 0.51, d: 7.0, dl: 6.0 },
  { x: 94.5, y: 24.4, r: 2, o: 0.76, d: 5.1, dl: 2.0 },
  { x: 59.0, y: 76.9, r: 2, o: 0.74, d: 4.9, dl: 6.2 },
  { x: 83.2, y: 15.1, r: 1.6, o: 0.94, d: 4.5, dl: 7.0 },
  { x: 33.5, y: 36.2, r: 1.8, o: 0.86, d: 3.5, dl: 4.0 },
  { x: 90.0, y: 21.1, r: 2.8, o: 0.88, d: 4.5, dl: 0.8 },
  { x: 4.3, y: 20.9, r: 2.4, o: 0.99, d: 5.7, dl: 4.9 },
  { x: 51.3, y: 89.2, r: 2.4, o: 0.69, d: 7.7, dl: 5.4 },
  { x: 51.8, y: 6.4, r: 1.6, o: 0.88, d: 4.2, dl: 0.8 },
  { x: 47.4, y: 8.7, r: 2, o: 0.56, d: 5.7, dl: 2.1 },
  { x: 44.8, y: 66.1, r: 2.4, o: 0.88, d: 7.8, dl: 3.9 },
  { x: 28.8, y: 2.5, r: 2.4, o: 0.92, d: 7.9, dl: 1.8 },
  { x: 62.0, y: 30.1, r: 2, o: 0.92, d: 4.0, dl: 2.4 },
  { x: 91.9, y: 33.7, r: 1.8, o: 0.91, d: 4.7, dl: 5.5 },
  { x: 2.3, y: 32.6, r: 1.8, o: 0.89, d: 6.6, dl: 3.5 },
  { x: 6.1, y: 4.6, r: 2, o: 0.79, d: 5.9, dl: 5.9 },
];

function NebulaBackdrop() {
  return (
    <div className="neb" aria-hidden="true">
      <svg
        className="neb__svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <defs>
          {/* each filter: fractal noise -> colour flood + alpha carved from the
              noise -> a little blur to soften the grain into gas */}
          <filter id="nebA" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0034 0.0082" numOctaves="5" seed="11" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.30
                      0 0 0 0 0.44
                      0 0 0 0 0.80
                      1.7 0.9 0.25 0 -1.14"
            />
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="nebB" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0055 0.0125" numOctaves="5" seed="29" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.52
                      0 0 0 0 0.66
                      0 0 0 0 0.95
                      1.9 1.0 0.3 0 -1.38"
            />
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="nebC" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.011 0.019" numOctaves="4" seed="5" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.72
                      0 0 0 0 0.82
                      0 0 0 0 1.0
                      2.1 1.1 0.4 0 -1.72"
            />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          {/* dust lanes: the same trick flooded near-black, laid over the gas to
              break the clouds up the way real dark nebulae do */}
          <filter id="nebD" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0042 0.0105" numOctaves="5" seed="47" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.02
                      0 0 0 0 0.03
                      0 0 0 0 0.06
                      1.8 1.0 0.3 0 -1.0"
            />
            <feGaussianBlur stdDeviation="6" />
          </filter>

          <radialGradient id="nebMaskL" cx="8%" cy="48%" r="45%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nebMaskR" cx="91%" cy="32%" r="48%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="44%" stopColor="#fff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nebMaskB" cx="34%" cy="96%" r="42%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nebMaskC" cx="50%" cy="44%" r="42%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="62%" stopColor="#fff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>

          <mask id="nebML"><rect width="1440" height="900" fill="url(#nebMaskL)" /></mask>
          <mask id="nebMR"><rect width="1440" height="900" fill="url(#nebMaskR)" /></mask>
          <mask id="nebMB"><rect width="1440" height="900" fill="url(#nebMaskB)" /></mask>
          <mask id="nebMC"><rect width="1440" height="900" fill="url(#nebMaskC)" /></mask>
        </defs>

        <g className="neb__drift neb__drift--a">
          <rect width="1440" height="900" filter="url(#nebA)" mask="url(#nebMR)" opacity="0.95" />
          <rect width="1440" height="900" filter="url(#nebA)" mask="url(#nebML)" opacity="0.72" />
        </g>
        <g className="neb__drift neb__drift--b">
          <rect width="1440" height="900" filter="url(#nebB)" mask="url(#nebMR)" opacity="0.8" />
          <rect width="1440" height="900" filter="url(#nebB)" mask="url(#nebMB)" opacity="0.55" />
        </g>
        <rect width="1440" height="900" filter="url(#nebC)" mask="url(#nebMC)" opacity="0.3" />
        <g className="neb__drift neb__drift--c">
          <rect width="1440" height="900" filter="url(#nebD)" mask="url(#nebMR)" />
          <rect width="1440" height="900" filter="url(#nebD)" mask="url(#nebML)" />
        </g>

        <g className="neb__dust">
          {DUST.map(([x, y, r, o], i) => (
            <circle key={i} cx={x} cy={y} r={r} opacity={o} />
          ))}
        </g>
      </svg>

      <div className="neb__lights">
        {LIGHTS.map((s, i) => (
          <i
            key={i}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              "--s": `${s.r}px`,
              "--o": s.o,
              "--d": `${s.d}s`,
              "--dl": `${s.dl}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default NebulaBackdrop;
