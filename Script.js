document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.carrossel-container');
  if (!container) return;
  const slides = container.children;
  let index = 0;
  const total = slides.length;
  // garante largura correta (cada slide = 100vw)
  // rota automática
  setInterval(() => {
    index = (index + 1) % total;
    container.style.transform = `translateX(-${index * 100}vw)`;
  }, 3500);
});


// ===== FILTRO DE PRODUTOS =====
const filtroBtns = document.querySelectorAll('.filtro-btn');
const produtos = document.querySelectorAll('.produto');

filtroBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filtroBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');

        produtos.forEach(prod => {
            if (category === 'todos' || prod.getAttribute('data-category') === category) {
                prod.style.display = 'block';
            } else {
                prod.style.display = 'none';
            }
        });
    });
});




const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productCards = document.querySelectorAll(".product-card");

function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;

  productCards.forEach(card => {
    const title = card.querySelector("h6").textContent.toLowerCase();
    const category = card.getAttribute("data-category");

    const matchSearch = title.includes(searchValue);
    const matchCategory = !categoryValue || category === categoryValue;

    if (matchSearch && matchCategory) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);





  // ===== AVISO DE ENVIO DE FORMULÁRIO =====
  function mostrarAviso(event) {
    event.preventDefault();

    const aviso = document.getElementById("mensagem-aviso");
    aviso.style.display = "block";
    aviso.style.color = "black";
    aviso.textContent = "Processando...";

    setTimeout(() => {
      aviso.style.color = "red";
      aviso.textContent = "Erro ao enviar, contacte-nos por outros meios.";
    }, 2000);
  }

  // Garantir que a página volte ao topo ao recarregar
  window.onload = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


