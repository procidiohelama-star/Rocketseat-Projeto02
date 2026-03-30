const USD = 5.25;
const EUR = 6.02;
const GBP = 6.95;

const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/g;
    amount.value = amount.value.replace(hasCharactersRegex, "");
});

form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convert(amount.value, USD, "US$");
            break;
        case "EUR":
            convert(amount.value, EUR, "€");
            break;
        case "GBP":
            convert(amount.value, GBP, "£");
            break;
    }
};

function convert(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = R$ ${formatCurrencyBRL(price)}`;
        
        let total = amount * price;
        if (isNaN(total)) {
            return alert("Por favor, insira um valor numérico válido.");
        }

        result.textContent = formatCurrencyBRL(total).replace("R$", "") + " Reais";
        footer.classList.add("show-result");

    } catch (error) {
        footer.classList.remove("show-result");
        console.error(error);
        alert("Ops! Ocorreu um erro. Tente novamente.");
    }
}

function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}