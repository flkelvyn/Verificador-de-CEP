const formCep = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");

async function buscarCep(cep) {
  mensagem.textContent = "Buscando endereço...";
  mensagem.className = "info";
  resultado.classList.add("oculto");
  btnBuscar.disabled = true;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error("Não foi possível consultar o CEP.");
    }

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error("CEP não encontrado.");
    }

    resCep.textContent = dados.cep;
    resLogradouro.textContent = dados.logradouro;
    resBairro.textContent = dados.bairro;
    resCidade.textContent = `${dados.localidade} - ${dados.uf}`;

    mensagem.textContent = "";
    mensagem.className = "";
    resultado.classList.remove("oculto");
  } catch (erro) {
    mensagem.textContent = erro.message;
    mensagem.className = "erro";
    resultado.classList.add("oculto");
  } finally {
    btnBuscar.disabled = false;
  }
}

formCep.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const cepLimpo = inputCep.value.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    mensagem.textContent = "Digite um CEP válido com 8 números.";
    mensagem.className = "erro";
    resultado.classList.add("oculto");
    return;
  }

  buscarCep(cepLimpo);
});
