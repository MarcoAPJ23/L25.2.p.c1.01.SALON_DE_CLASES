export default class Cl_estudiante {
  private _nombre: string = "";
  private _edad: number = 0;
  private _sexo: string = "";
  constructor(nombre: string, edad: number, sexo: string) {
    this.nombre = nombre;
    this.edad = edad;
    this._sexo = sexo;
  }
  set nombre(n: string) {
    this._nombre = n;
  }
  get nombre(): string {
    return this._nombre;
  }
  set edad(n: number) {
    this._edad = +n;
  }
  get edad(): number {
    return this._edad;
  }
  set sexo(s: string) {
    this._sexo = s;
  }
  get sexo(): string {
    return this._sexo
  }
}
