class Tamagotchi {
    constructor(nombre, descripcion, avatar, felicidad, salud, limpieza, energia, arrayImagenes) {
        this.nombre = nombre;
        this.descripcion =descripcion; 
        this.avatar = avatar;
        this.felicidad = felicidad;
        this.salud = salud; //6
        this.limpieza = limpieza;
        this.energia = energia;
        this.arrayImagenes = arrayImagenes;
        this.estaVivo = true;
    }

    cambiaValor(propiedad, valor) {
        this[propiedad] += Math.max(0, Math.min(10, valor));
      // suponiendo que salud vale 6
      // this.salud  += Math.max(0 , Math.min(10, 6+3))
      // cambia el valor de salud a 9
    }

    duchar() {
        this.limpieza = 10;
        this.salud = this.cambiaValor("salud", 3)
    }

    jugar() {
        this.felicidad = this.cambiaValor("felicidad", 2) 
        this.energia = this.cambiaValor("energia", -2) 
        this.limpieza = this.cambiaValor("limpieza", -2) 
        this.comprobarVida();
    }

    comprobarVida() {
       // se muere si se le acaba la salud o la energia
       if (this.salud === 0 || this.energia === 0) this.estaVivo = false;
    }

    disminuirVida() {
        this.salud = this.cambiaValor("salud", -1)
        this.felicidad = this.cambiaValor("felicidad", -1)
        this.limpieza = this.cambiaValor("limpieza", -1)
        this.energia = this.cambiaValor("energia", -1)
        this.comprobarVida();
    }

}

class Accion {
    constructor(accion, imagen) {
        this.accion = accion;
        this.imagen = imagen;    
    }
}