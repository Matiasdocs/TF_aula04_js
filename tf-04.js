function darBoasVindas(nome) {
    console.log("Bem-vindo, " + nome);
}
darBoasVindas("Matheus");

const dobrar = function(numero) {
    return numero * 2;
}
console.log(dobrar(5));

const usuario = {
    nome: "Matheus",
    saudar: function() {
        console.log("Olá do objeto!");
    }
};
usuario.saudar();

function executar(callback) {
    console.log("Iniciando processo...");
    callback();
}

executar(function() {
    console.log("Callback executado com sucesso!");
});