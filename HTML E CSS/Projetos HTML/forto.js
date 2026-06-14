function gerar(){
var num =document.getElementById('leb')
var tab=document.getElementById('seltab')


if(num.value.length==0){
window.alert("Por favor,Digite um numero!")
}else {
    var n=Number(num.value) 

    var i=1
    tab.innerHTML=''
    while(i<=10){
        var item=document.createElement('option')
        item.text=`${n} x ${i}= ${n*i}`
        tab.appendChild(item)
        i++
        
    }
}if(n>12){
    window.alert("Insira um abaixo de 12! ")
     tab.innerHTML=''
}
    
}