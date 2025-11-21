import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NzOptionComponent, NzSelectComponent} from 'ng-zorro-antd/select';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NzSelectComponent, NzOptionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'ngzorrobug';
}
