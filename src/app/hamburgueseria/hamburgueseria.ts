import { Component } from '@angular/core';

@Component({
  selector: 'app-hamburgueseria',
  standalone: false,
  templateUrl: './hamburgueseria.html',
  styleUrl: './hamburgueseria.css',
})
export class Hamburgueseria {
  hamburguesa=false;
  intentoSesion=false;
  sesionIniciada=false;
  userInput="";
  passwordInput="";
  idUsuarioActual=0;

  productos: Producto[]=[
    {id:1,nombre:"La Fogoneta",categoria:"hamburguesa",stock:5,usuarioId:null},
    {id:2,nombre:"Burbuja Explosiva",categoria:"bebida",stock:8,usuarioId:null},
    {id:3,nombre:"Doble Eclipse",categoria:"hamburguesa",stock:2,usuarioId:null},
    {id:4,nombre:"Lima Ráfaga",categoria:"bebida",stock:3,usuarioId:null},
    {id:5,nombre:"La Montañesa BBQ",categoria:"hamburguesa",stock:9,usuarioId:null},
    {id:6,nombre:"Cola Fusión",categoria:"bebida",stock:10,usuarioId:null},
    {id:7,nombre:"TurboCheese",categoria:"hamburguesa",stock:2,usuarioId:null},
    {id:8,nombre:"Tropical Rush",categoria:"bebida",stock:3,usuarioId:null},
    {id:9,nombre:"Crunch Suprema",categoria:"hamburguesa",stock:7,usuarioId:null},
    {id:10,nombre:"Frambuesa Flash",categoria:"bebida",stock:0,usuarioId:null},
  ];

  usuarios:Usuario[]=[
    {id:1,username:"Michi",password:"micaela"},
    {id:2,username:"Kiwi",password:"kiwi"},
    {id:3,username:"Jouni",password:"pollo"},
  ];

  constructor() {

  }
  ngOnInit(){
    const productosGuardados = localStorage.getItem('productos');
    if (productosGuardados){
      this.productos = JSON.parse(productosGuardados);
    }
  }
  cambioHamburguesas(){
    this.hamburguesa=true;
  }
  cambioBebidas(){
    this.hamburguesa=false;
  }
  intentarIniciarSesion(){
    this.intentoSesion=true;
  }
  inicioSesion(){
    this.usuarios.forEach(usuario => {
      if (usuario.username==this.userInput && usuario.password==this.passwordInput){
        this.sesionIniciada=true;
        this.intentoSesion=false;
        this.idUsuarioActual=usuario.id;
      }
    })
  }
  cerrarSesion(){
    this.sesionIniciada = false;
    this.idUsuarioActual = 0;
  }
  pedirProducto(idProducto:number){
    if (!this.sesionIniciada){
      alert('Debes iniciar sesión para pedir productos');
      this.intentoSesion = true;
      return;
    }

    this.productos.forEach(producto => {
      if(idProducto == producto.id){

        if (producto.stock <= 0){
          alert('Producto sin stock');
          return;
        }

        if (producto.usuarioId === this.idUsuarioActual){
          alert('Ya has pedido este producto');
          return;
        }

        producto.stock = producto.stock - 1;
        producto.usuarioId = this.idUsuarioActual;
      }
    });

    this.guardarProductos();
  }
  guardarProductos(){
    localStorage.setItem('productos', JSON.stringify(this.productos));
  }
}

interface Producto{
  id: number;
  nombre: string;
  categoria: "hamburguesa"|"bebida";
  stock: number;
  usuarioId: number|null;
}
interface Usuario{
  id: number;
  username: string;
  password: string;
}
