import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'todo';
  zadanie=""

  zadania=[
    {zadanie:"spacer z psem", wykonanie:false},
    {zadanie:"siłownia", wykonanie:false},
    {zadanie:"gotowanie", wykonanie:false},
    {zadanie:"program wpf", wykonanie:false}
  ]

  dodaj(){
    if(this.zadanie.trim()!=""){
      this.zadania.push({zadanie: this.zadanie, wykonanie:false})
    }
    this.zadanie=""
  }
  wykonaj(index:number){
    this.zadania[index].wykonanie=!this.zadania[index].wykonanie
  }
}
