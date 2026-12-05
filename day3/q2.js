const PRICE = 4500;
let qty = 0;

const qtySpan = document.querySelector("#qty");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");

const render = (event) => {
    if (event.target.id === "plus") {
        qtySpan.textContent = Number(qtySpan.textContent) + 1;
    } else if (event.target.id === "minus") {
        if (Number(qtySpan.textContent) === 0) {
            return;
        }
        qtySpan.textContent = Number(qtySpan.textContent) - 1;
    }
    console.log(event.target.id);
};

plusBtn.addEventListener("click", (event) => {
    render(event);
});
minusBtn.addEventListener("click", (event) => {
    render(event);
});

const el_request = document.querySelector("#request");
const el_reqLen = document.querySelector("#req-len");

const inputCount = () => {
    valCnt = el_request.value.length;
    el_reqLen.textContent = `${valCnt}/30`;
    el_reqLen.classList.toggle("warn", valCnt >= 25);
};

el_request.addEventListener("input", inputCount);
