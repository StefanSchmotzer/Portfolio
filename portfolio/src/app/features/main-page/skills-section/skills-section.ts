import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import {TranslatePipe } from '@ngx-translate/core';
import { Reveal } from '@shared/reveal';

@Component({
  selector: 'app-skills-section',
  imports: [RouterLink, TranslatePipe, Reveal],
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.scss',
})
export class SkillsSection {}
