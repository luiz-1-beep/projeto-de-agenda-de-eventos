const eventos = [
  { id: 1, titulo: "Workshop JavaScript", descricao: "Aprenda JS básico." },
  { id: 2, titulo: "Palestra Frontend", descricao: "HTML e CSS avançado." },
  { id: 3, titulo: "Feira Cultural", descricao: "Evento cultural da cidade." }
];

const lista = document.getElementById("listaEventos");
const busca = document.getElementById("busca");

function renderizarEventos(listaEventos) {
  lista.innerHTML = "";

  listaEventos.forEach(evento => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${evento.titulo}</h3>
      <button class="btn" onclick="alert('${evento.descricao}')">
        Detalhes
      </button>
    `;

    lista.appendChild(card);
  });
}

renderizarEventos(eventos);

busca.addEventListener("input", () => {
  const texto = busca.value.toLowerCase();
  const filtrados = eventos.filter(e =>
    e.titulo.toLowerCase().includes(texto)
  );
  renderizarEventos(filtrados);
});

/* Validação */
document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const erroNome = document.getElementById("erroNome");
  const erroEmail = document.getElementById("erroEmail");
  const mensagem = document.getElementById("mensagem");

  erroNome.textContent = "";
  erroEmail.textContent = "";
  mensagem.textContent = "";

  let valido = true;

  if (nome.value.length < 3) {
    erroNome.textContent = "Nome deve ter no mínimo 3 caracteres.";
    valido = false;
  }

  if (!email.value.includes("@")) {
    erroEmail.textContent = "Email inválido.";
    valido = false;
  }

  if (valido) {
    mensagem.textContent = "Mensagem enviada com sucesso!";
    this.reset();
  }
});
