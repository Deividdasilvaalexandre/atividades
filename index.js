// npm install --save readline-sync

const rl = require('readline-sync')

const Cubo = require('./models/Cubo')
const Cone = require('./models/Cone')
const Cilindro = require('./models/Cilindro')

let op = 0
do{

    console.log('|--------------------|')
    console.log('|-- 1 = Cilindro   --|')
    console.log('|-- 2 = Cone       --|')
    console.log('|-- 3 = Cubo       --|')
    console.log('|--------------------|')
    console.log('\n')
    
    op = Number(rl.question('qual a sua opcao:'))
    console.log(op)
    
    if(op === 1){
        let r = Number(rl.question('Qual o valor do raio:'))
        let h = Number(rl.question('Qual o valor da altura:'))
        let cilindro = new Cilindro(r,h)
        let areaBase = cilindro.calcularAreaBase()               
        let areaLateral = cilindro.calcularAreaLateral()
        let areaTotal = cilindro.calcularAreaTotal()
        let volume = cilindro.calcularVolume()

        console.log(`A área total do cilíndro é: ${areaTotal}`)
        console.log(`O volume do cilíndro é: ${volume}`)
    }else if(op === 2){
        let r = Number(rl.question('Qual o valor do raio:'))
        let h = Number(rl.question('Qual o valor da altura::'))
        let cone = new Cone(r,h)
        let areaBase = cone.calcularAreaBase()
        let volume = cone.calcularVolume()

        console.log(`A área base do cone é: ${areaBase}`)
        console.log(`O volume do cone é: ${volume}`)

    }else if(op === 3){
        let a = Number(rl.question('Qual o valor da aresta:'))
        let cubo = new Cubo(a)
        let areaLateral = cubo.calcularAreaLateral()
        let areaTotal = cubo.calcularAreaTotal()
        let volume = cubo.calcularVolume()
        
        console.log(`A área lateral do cubo da aresta é: ${areaLateral}`)
        console.log(`A área total do cubo da aresta é: ${areaTotal}`)
        console.log(`O volume do cubo da aresta é: ${volume}`)
        
    }else(
        console.log('Opção inválida! Digite novamente!')
    )
    

}while(op !== 0)
    console.log('Fim do programa')