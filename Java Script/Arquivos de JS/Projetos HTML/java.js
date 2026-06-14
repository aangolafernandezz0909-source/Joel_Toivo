function verificar() {

  var b=window.document.getElementById('bed')  
  var t=window.document.getElementById('mt')
  var f=window.document.getElementById('kl')
  var pr=window.document.getElementById('pr')

  if (b.value.length==0 || t.value.length==0 || f.value.length==0){
    alert(`[ERROR] Faltam dados! \u{1F928}\u{1F928}`)
  }else{
     pr.innerHTML=`Contando:`
     var h=Number(b.value)
     var k=Number(t.value)
     var a=Number(f.value)
     if(a<=0){
      window.alert("Passo Invalido! Considerando 1")
      a=1
     }
     if(h<k){
      //Contagem Crescente
     for(var c=h;c<=k;c+=a){
      pr.innerHTML+=`${c} \u{1F449}`
      
     }
     } else if(h>k){
        for(var c=h;c>=k;c-=a){
      pr.innerHTML+=`${c} \u{1F449}`
     }
    }
     pr.innerHTML+= `\u{1F49C}`
  }
  }
