let amigo={
    nome:"Jose",
    sexo:"Masculino",
    peso: 45.4,
    engordar(p) {
        console.log("Engordou")
        this.peso +=p

    }
}
amigo.engordar(78)
console.log(`${amigo.nome} pesa ${amigo.peso}Kg`)