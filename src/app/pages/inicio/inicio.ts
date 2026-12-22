import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { Cursos } from './cursos/cursos';
import { Feedbacks } from './feedbacks/feedbacks';
import { About } from '../sobre/sobre';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-inicio',
  imports: [
    Hero,
    Cursos,
    Feedbacks,
    About,
    Footer
  ],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio {

}
