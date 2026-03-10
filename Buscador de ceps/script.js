async function searchCep() {
  var cepInput = document.getElementById("cep");

  if (cepInput.value == "") {
    alert("CEP vazio!");
    return;
  }

  try {

    var infoCep = await fetch(
      `https://viacep.com.br/ws/${cepInput.value}/json/`
    );

    var dados = await infoCep.json();

    // CEP não encontrado
    if (dados.erro) {
      alert("CEP não encontrado!");
      return;
    }

    document.getElementById("rua").innerHTML = dados.logradouro;
    document.getElementById("bairro").innerHTML = dados.bairro;
    document.getElementById("localidade").innerHTML = dados.localidade;
    document.getElementById("estado").innerHTML = dados.estado;

  } catch (erro) {
    alert("Erro ao buscar o CEP. Tente novamente.");
    console.log("Erro:", erro);
  }
}