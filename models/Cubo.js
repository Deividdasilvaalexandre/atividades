class Cubo{
    constructor(a){
    this.a = a
}
    calcularAreaLateral(){
        return 4 * this.a * this.a
    }

    calcularAreaTotal(){
        return 6 * this.a * this.a
    }

    calcularVolume(){
        return this.a * this.a * this.a
    }

}

module.exports = Cubo