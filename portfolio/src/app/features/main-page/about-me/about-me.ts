import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Reveal } from '@shared/reveal';

@Component({
  selector: 'app-about-me',
  imports: [TranslatePipe, Reveal],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {}