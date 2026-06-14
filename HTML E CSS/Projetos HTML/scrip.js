function Calcular () {
      var pais=window.document.getElementById('bp')
    var ty=String(pais.value)
    var img=window.document.getElementById('imagem')
    
    ty=="Brasil"
    ty=="China"
    ty=="USA"
    ty=="Portugal"
    ty=="França"
    ty=="Africa do sul"
    if(ty=="Brasil"){
        pdt.innerHTML=`País: ${ty}`
        img.src = 'brasil.png'
        document.body.style.background ='#458638ff'
    }
    else if(ty=="China"){
        pdt.innerHTML=`País: ${ty}`
        img.src = 'china.png'
        document.body.style.background ='#7e1a1aff'
    } else if(ty==" USA"){
        pdt.innerHTML=`País: ${ty}`
        img.src = 'usa.png'
        document.body.style.background ='#00226dff'
    }else if(ty=="Portugal"){
      pdt.innerHTML=`País: ${ty}`
        img.src = 'portugal.png'
        document.body.style.background ='#ff0000ff'  
    }else if(ty=="França"){
        pdt.innerHTML=`País: ${ty}`
        img.src = 'franca.png'
        document.body.style.background ='#c3bcceff'
    }else if(ty=="Africa do sul"){
        pdt.innerHTML=`País: ${ty}`
        img.src = 'africa.png'
        document.body.style.background ='#050507b6'
    }else{
        pdt.innerHTML="[ERROR] insira os dados corretamente!!"
    }

}

  
        

    
    
    
    

