let orders = [];

const form = document.querySelector("#order-form");

const doSubmit = (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    let order = { ...data, no: orders.length + 1 };

    orders = [...orders, order];
    const el_orderMsg = document.querySelector("#order-msg");
    el_orderMsg.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;

    const li = document.createElement("li");
    const el_orderList = document.querySelector("#order-list");

    li.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
    el_orderList.append(li);

    console.log(orders.length);
    console.log(typeof order.qty);

    form.reset();
};

form.addEventListener("submit", doSubmit);
