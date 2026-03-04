class Cilindro{
    constructor(r,h){
        this.r = r
        this.h = h
    }

    calcularVolume(){
        return 3.1415927 * this.r * this.r * this.h
    }

    calcularAreaTotal(){
        return 2 * this.calcularAreaBase() + this.calcularAreaLateral()
    }

    calcularAreaBase(){
        return 3.1415927 * this.r * this.r
    }

    calcularAreaLateral(){
        return 2 * 3.1415927 * this.r * this.h
    }

}
module.exports = Cilindro