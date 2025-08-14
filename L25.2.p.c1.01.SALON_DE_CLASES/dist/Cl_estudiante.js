export default class Cl_estudiante {
    constructor(nombre, edad, sexo) {
        this._nombre = "";
        this._edad = 0;
        this._sexo = "";
        this.nombre = nombre;
        this.edad = edad;
        this._sexo = sexo;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set edad(n) {
        this._edad = +n;
    }
    get edad() {
        return this._edad;
    }
    set sexo(s) {
        this._sexo = s;
    }
    get sexo() {
        return this._sexo;
    }
}
