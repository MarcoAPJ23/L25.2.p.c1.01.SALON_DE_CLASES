export default class Cl_salon {
    constructor() {
        this.acumE = 0;
        this.cntEstd = 0;
        this.mayEdad = "";
        this.edadM = 0;
        this.total_chicas = 0;
        this.f_MG = 0;
    }
    procesarEstudiante(est) {
        this.acumE = this.acumE + est.edad;
        this.cntEstd = this.cntEstd + 1;
        if (est.edad > this.edadM) {
            this.edadM = est.edad;
            this.mayEdad = est.nombre;
        }
        if (est.sexo == "F" && est.edad >= 18) {
            this.total_chicas++;
            this.f_MG++;
        }
        else if (est.sexo == "F") {
            this.total_chicas++;
        }
    }
    get edadProm() {
        return this.acumE / this.cntEstd;
    }
    get mayE() {
        return this.mayEdad;
    }
    get porc_MG() {
        return (this.f_MG / this.total_chicas) * 100;
    }
}
