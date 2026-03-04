class Cone{
    constructor(r,h){
        this.r = r
        this.h = h
    }
    
    
    
    calcularAreaBase(){
        return 3.1415927 * this.r * this.r
    }

    calcularVolume(){
        return 3.1415927 * this.r * this.r * this.h / 3
    }
}

module.exports = Cone