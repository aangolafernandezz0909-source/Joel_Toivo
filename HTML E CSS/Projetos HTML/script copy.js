function verificar (){
  var data = new Date()
  var ano = data.getFullYear()
  var fano = document.getElementById('txtano')
  var res = document.getElementById('res')

  if(fano.value.length == 0 || Number(fano.value) >ano){
    window.alert("[ERROR] Verifique e tente novamente!") 
  }else{
    var fsex = document.getElementsByName('radsex')
    var idade = ano - Number(fano.value)
    
    var genero= ''
    var img=document.createElement('img')
    img.setAttribute('id', 'foto')
    if(fsex[0].checked) {
        genero='Homem'
        if(idade>=1 && idade<=11){
            //Criança
            img.setAttribute('src', 'menina.png')
         } else if (idade>=12 && idade<=21 ){
            //Jovem
          img.setAttribute('src', 'homen.png')
         }else if(idade>22 && idade<2000){
            //Velho
      img.setAttribute('src', 'avo.png')}
    else if(fsex[1].checked){
        genero='Mulher'
         if(idade>=1 && idade<11){
        img.setAttribute('src', 'menina.png')
            //Criança
         } else if (idade>=12 && idade<21 ){
            //Jovem
            img.setAttribute('src', 'moca.png')
         }else if(idade>=22 && idade<50){}
            //Velho
            img.setAttribute('src', 'avo.png')
    }
    res.style.textAlign ='center'
    res.innerHTML=`Dectetamos: ${genero} com ${idade} anos`
    res.appendChild(img)
  }
}
}

