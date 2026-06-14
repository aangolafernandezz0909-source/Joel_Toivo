function carregar(){
    var msg = window.document.getElementById('msg')
var img = window.document.getElementById('imagem')
var data=new Date()
var hora=data.getHours()

msg.innerHTML=`Agora são ${hora} horas`

if(hora>=0 && hora<12){
    //Bom dia
    img.src ='fotomanh.png'
    document.body.style.background='Blue'
}else if(hora>=12 && hora<17){
    //Boa Tarde
    img.src ='fototard.png'
     document.body.style.background='orange'
}else if(hora>=18 && hora<5){
    //Boa Noite
    img.src ='fotonoit.png'
     document.body.style.background='grey'
}else if(hora>23){
    msg.innerHTML='Hora indefinida'
    
    
}

}



