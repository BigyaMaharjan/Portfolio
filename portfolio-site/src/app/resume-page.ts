import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { profile } from './data/profile.data';
import { Icon } from './icon';

@Component({
  selector: 'app-resume-page',
  imports: [Icon],
  templateUrl: './resume-page.html',
  styleUrl: './resume-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumePage {
  readonly profile = profile;
  readonly resumePdfUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(profile.resumeUrl);
}
