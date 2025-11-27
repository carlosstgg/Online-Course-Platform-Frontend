import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Header } from './components/common/header/header';
import { Footer } from './components/common/footer/footer';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [CommonModule, RouterModule, Header, Footer],
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('app-cursos');
}
