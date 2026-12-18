import { ChangeDetectionStrategy, Component, input } from '@angular/core';

let avatarSeq = 0;

@Component({
  selector: 'app-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 240 240"
      role="img"
      aria-label="Illustrated portrait of Bigya Maharjan as a hooded developer"
    >
      <defs>
        <clipPath [attr.id]="clipId">
          <circle cx="120" cy="120" r="112" />
        </clipPath>
      </defs>

      <circle cx="120" cy="120" r="112" fill="var(--surface-raised)" />
      <g [attr.clip-path]="'url(#' + clipId + ')'">
        <rect x="8" y="8" width="224" height="224" fill="var(--surface)" />

        <path
          d="M58 156 C58 84 84 54 120 54 C156 54 182 84 182 156 Z"
          fill="var(--surface-raised)"
          stroke="var(--border-strong)"
          stroke-width="3"
        />

        <path
          d="M94 96 h52 a16 16 0 0 1 16 16 v20 a28 28 0 0 1 -28 28 h-28 a28 28 0 0 1 -28 -28 v-20 a16 16 0 0 1 16 -16 z"
          fill="#e7b48f"
        />

        <path
          d="M104 168 q16 10 32 0"
          fill="none"
          stroke="#a9764f"
          stroke-width="4"
          stroke-linecap="round"
        />

        <rect x="78" y="108" width="84" height="28" rx="14" fill="var(--accent)" opacity="0.92" />
        <rect
          x="78"
          y="108"
          width="84"
          height="28"
          rx="14"
          fill="none"
          stroke="var(--accent-strong)"
          stroke-width="2"
        />
        <rect x="86" y="115" width="24" height="6" rx="3" fill="#ffffff" opacity="0.55" />

        <path
          d="M68 112 C68 70 90 46 120 46 C150 46 172 70 172 112"
          fill="none"
          stroke="var(--text-muted)"
          stroke-width="9"
          stroke-linecap="round"
        />
        <rect x="52" y="98" width="22" height="44" rx="11" fill="var(--text-muted)" />
        <rect x="166" y="98" width="22" height="44" rx="11" fill="var(--text-muted)" />

        <path
          d="M42 220 C42 174 78 154 120 154 C162 154 198 174 198 220 Z"
          fill="var(--surface-raised)"
          stroke="var(--border-strong)"
          stroke-width="3"
        />
      </g>

      <circle
        cx="120"
        cy="120"
        r="112"
        fill="none"
        stroke="var(--border-strong)"
        stroke-width="2"
      />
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
      filter: drop-shadow(0 16px 32px rgb(0 0 0 / 24%));
    }
  `,
})
export class Avatar {
  readonly size = input(260);
  protected readonly clipId = `avatar-clip-${avatarSeq++}`;
}
