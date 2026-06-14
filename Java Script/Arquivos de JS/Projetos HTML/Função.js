/*function num(n1,n2,){
 if(n1==n2){
    return 'Numeros Iguais'
 } else{
    return 'Numeros Diferentes'
 }
}

console.log(num(10,10))*/

function media(n1,n2,n3){
    let med=n1+n2+n3/2
    if(med>=10){
        return 'APROVADO!'
    }else{
        return 'REPROVADO!'
    }
}

console.log(media(2,10,8))