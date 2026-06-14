let num=document.querySelector('input#num')
let tab=document.querySelector('select#tab')
let res=document.querySelector('div#res')
let valores=[]


function Numb(n){
    if(Number(n) >=1 && Number(n)<=100){
        return true
    }else{
        return false
    }

}

function inlista(n,l){
    if(l.indexOf(Number(n)) != -1) {
        return true
    }else{
        return false
    }

}


function adicionar() {
    if(Numb(num.value) && !inlista(num.value, valores)){
       valores.push(Number(num.value))
       let item =document.createElement('option')
       item.text=`Valor ${num.value} adicionado`
       tab.appendChild(item)
       res.innerHTML=''
    }else{
        window.alert('Valor invalido ou encontrado na lista')
        window.alert("Os valores devem estar abaixo de 100!")
    }
    num.value=''
    num.focus()
}

function finalizar(){
    if(valores.length==0){
        window.alert("Adicione valores antes de finalizar!")
    }else{
        let total = valores.length
        let maior=valores[0]
        let menor=valores[0]
        let soma=0
        let media=0
        for(let pos in valores){
            soma+=valores[pos]
            if(valores[pos] > maior)
                maior =valores[pos]
            if(valores[pos]< menor)
                menor=valores[pos]
        }
        media =soma/total
        res.innerHTML=''
        res.innerHTML+= `<p>Ao todo, temos <strong>${total}</strong> números cadastrados.😍😎<p>`
        res.innerHTML+=`<p>O maior valor informado foi <strong>${maior}</strong>.</p>`
        res.innerHTML+=`<p>O maior valor informado foi <strong>${menor}</strong>.</p>`
        res.innerHTML+=`<p>Somando todos os valores temos, <strong>${soma}</strong>.</p>`
        res.innerHTML+=`<p>A media de todo os valores é <strong>${media}</strong>.</p>`
    }
}


