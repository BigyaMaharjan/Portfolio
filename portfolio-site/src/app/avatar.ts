import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// 16x16 pixel portrait: hooded developer, headphones, green visor.
const ART = [
  '................',
  '.....oooooo.....',
  '....oHHHHHHo....',
  '...oHHHHHHHHo...',
  '..oHHDDDDDDHHo..',
  '..oHDSSSSSSDHo..',
  '.PPDSSSSSSSSDPP.',
  '.PPDVVVVVVVVDPP.',
  '.PPDVvvVVVVVDPP.',
  '.PPDSSSSSSSSDPP.',
  '..oHDSSmmSSDHo..',
  '..oHHDssssDHHo..',
  '..oHHHDDDDHHHo..',
  '.oHHHHHHHHHHHHo.',
  'oHHHHHHHHHHHHHHo',
  'oHHHHHHHHHHHHHHo',
];

const PALETTE: Record<string, string> = {
  o: '#0b0b0c',
  H: '#4a4a50',
  D: '#323237',
  S: '#e7b48f',
  s: '#c98f68',
  m: '#a9764f',
  P: '#85858b',
  V: 'var(--accent)',
  v: '#c9f2dc',
};

interface Pixel {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly fill: string;
}

// One rect per horizontal run of the same color.
function toRuns(rows: readonly string[]): Pixel[] {
  const runs: Pixel[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const key = row[x];
      let w = 1;
      while (row[x + w] === key) w++;
      if (PALETTE[key]) runs.push({ x, y, w, fill: PALETTE[key] });
      x += w;
    }
  });
  return runs;
}

console.assert(
  ART.length === 16 && ART.every((row) => row.length === 16),
  'avatar art must be 16x16',
);

const PIXELS = toRuns(ART);

@Component({
  selector: 'app-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="-1 -1 18 18"
      shape-rendering="crispEdges"
      role="img"
      aria-label="8-bit pixel portrait of Bigya Maharjan as a hooded developer with headphones"
    >
      <rect x="-1" y="-1" width="18" height="18" rx="1.5" fill="var(--surface)" />
      @for (p of pixels; track $index) {
        <rect [attr.x]="p.x" [attr.y]="p.y" [attr.width]="p.w" height="1" [attr.fill]="p.fill" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      line-height: 0;
    }

    svg {
      display: block;
      max-width: 100%;
      height: auto;
      image-rendering: pixelated;
    }
  `,
})
export class Avatar {
  readonly size = input(96);
  protected readonly pixels = PIXELS;
}
