function Somar(){
   
    var num1=document.getElementById('adicao')
    var num2=document.getElementById('add')
    var n=Number(num1.value)
    var p=Number(num2.value)
    var soma=n+p

    if(num1.value.length==0){ 
         window.alert(`É Preciso enserir um número na primeira coluna!`)
        res.innerHTML=''
    }else if(num2.value.length==0 ){
        window.alert(`É Preciso enserir um número na segunda coluna!`)
        res.innerHTML=''  
    }else if(soma=n+p){
    res.innerHTML=''
    res.innerHTML+=`A soma de ${n} + ${p} é igual a: <strong>${soma}<strong> \u{1F9E1}`
    document.body.style.background='orange'
     res.style.textAlign='center'

}else{
    res.innerHTML="Insira corretamente os dados"
    window.alert("Verifica cuidadosamente os dados inseridos")
    document.body.style.background='rgb(9, 144, 235)'
}


}
function multiplicar (){
    var nume1=document.getElementById('mult')
    var nume2=document.getElementById('mul')
    var nu1=Number(nume1.value)
    var nu2=Number(nume2.value)
    var multiplicar=nu1*nu2

    if(nume1.value.length==0){
        window.alert("É Preciso enserir um número na primeira coluna!")
        res.innerHTML=''
    }else if(nume2.value.length==0){
        window.alert("É Preciso enserir um número na segunda coluna!")
        res.innerHTML=''
    }else if(multiplicar=nu1*nu2){ 
    res.innerHTML=''
    res.innerHTML+=`A multiplicação de ${nu1} x ${nu2} é igual a: <strong>${multiplicar}<strong> \u{1F499}`
    document.body.style.background='green'
     res.style.textAlign='center'
    

    }
} 

function subtrair(){
    var numer1=document.getElementById('sub')
    var numer2=document.getElementById('subt')
    var numr1=Number(numer1.value)
    var numr2=Number(numer2.value)
    var subtrair=numr1-numr2

    if(numer1.value.length==0){
        window.alert("É Preciso enserir um número na primeira coluna!")
        res.innerHTML=''
    }else if(numer2.value.length==0){
        window.alert("É Preciso enserir um número na segunda coluna!")
        res.innerHTML=''
    }else if(subtrair=numr1-numr2){
    res.innerHTML=''
    res.innerHTML+=`A subtração de ${numr1} - ${numr2} é igual a: <strong>${subtrair}<strong> \u{2764}`
    document.body.style.background='red'
    res.style.textAlign='center'
    

    }

}