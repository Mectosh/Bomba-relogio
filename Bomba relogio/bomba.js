let  contador;
let segundos;
let opcao;
let i = 1;
opcao = prompt("digite 1 para crescente ou 2 para decrescente: ");
contador = prompt("digite o tempo em segundos: "); 
segundos = contador;
if (opcao == 1) {
   
    while (i <= segundos) {
        console.log("Detonacao em", i, "segundos");
        i++;
    }
}
else if (opcao == 2) { 
   
    while (segundos > 0) {
        console.log("Detonacao em", segundos, "segundos");
        segundos--;
}
}
console.log("BOOM!");
