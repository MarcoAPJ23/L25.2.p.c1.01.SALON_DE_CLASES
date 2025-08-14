import Cl_estudiante from "./Cl_estudiante";

export default class Cl_salon {
  private acumE: number = 0;
  private cntEstd: number = 0;
  private mayEdad: string = "";
  private edadM: number = 0;
  private total_chicas: number = 0;
  private f_MG: number = 0;
  constructor() {}
  procesarEstudiante(est: Cl_estudiante) {
    this.acumE = this.acumE + est.edad;
    this.cntEstd = this.cntEstd + 1;
    if (est.edad > this.edadM) {
      this.edadM = est.edad;
      this.mayEdad = est.nombre;
    }
    if (est.sexo == "F" && est.edad >= 18){
      this.total_chicas ++;
      this.f_MG ++;
      } else if (est.sexo == "F" ) {
      this.total_chicas ++;
      }
  }
  get edadProm() {
    return this.acumE / this.cntEstd;
  }
  get mayE() {
    return this.mayEdad;
  }
  get porc_MG() {
    return (this.f_MG/this.total_chicas)*100;
  }
}
