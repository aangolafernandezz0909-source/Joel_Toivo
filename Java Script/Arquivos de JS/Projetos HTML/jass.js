function Acessar(){
    var codig=document.getElementById('codig')
    var res=document.getElementById('res')
    var par=document.getElementById('part')
    
    codig.focus()
    var cod=Number(codig.value)
    

  if(codig.value.length==0){
        window.alert("Insira o codigo! e tente novamente!")
  }else if(cod==2027){
   
        var cod=2027
        var cod=Number(codig.value)
        window.alert("Codigo acessado!")
        window.alert("Seja Bem-Vindo Joel!🖐🖐")
        res.innerHTML='Codigo Acessado!👍👍'
        document.body.style.background ='#ac0707ff'
        res.innerHTML='Nome:Joel Data de Nascimento:2008 MÊS:Fevereiro Escola:IMTATIC Idade:17 Origem: Angolana'
        imagem.src = 'BZ.png'

        }else{
        window.alert("PIN INCORRETO! Introduza outro codigo!")
    }
}