import { Component } from '@angular/core';
import { HeroSobre } from './hero-sobre/hero-sobre';
import { Professores } from './professores/professores';

@Component({
  selector: 'app-about',
  imports: [HeroSobre, Professores],
  templateUrl: './sobre.html',
  styleUrl: './sobre.scss'
})
export class About {

}
