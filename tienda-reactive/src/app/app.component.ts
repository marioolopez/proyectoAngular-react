import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{

  public miformulario!: FormGroup;

  constructor(){}

  ngOnInit(): void {
    this.miformulario = new FormGroup({ //definimos el formulario dentro del constuctor
      nombre: new FormControl('',[Validators.required, Validators.minLength(3)]),
      email: new FormControl('',[Validators.required, Validators.email]),
      password: new FormControl('',[Validators.required, Validators.minLength(6)])
    });
  }

  enviar(){
    if(this.miformulario.valid){
      alert("Formulario VALIDO!");
    }
    else{
      alert("Formulario inválido!");
    }
  }
}
