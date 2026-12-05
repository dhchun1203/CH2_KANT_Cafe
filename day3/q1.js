// 1
const cafeTitle = document.querySelector("#cafe-title");
const menus = document.querySelectorAll(".menu");

// 2
console.log(cafeTitle.textContent);
console.log(menus.length);

// 3
menus.forEach((menu, index) => {
    console.log(`${index + 1}. ${menu.textContent}`);
});

// 4
cafeTitle.textContent = "KANT 카페 메뉴판";

// 5
menus[1].classList.add("best");

// 6
menus[3].classList.toggle("soldout");
console.log(`녹차라떼 품절 여부: ${menus[3].classList.contains("soldout")}`);

// 7
let li = document.createElement("li");
menuList = document.querySelector(".menu-list");
li.textContent = "아이스티";
menuList.append(li);

// 8
menus[2].remove();

// 9
let notice = document.querySelector("#notice");
notice.innerHTML = "<b>NEW</b> 아이스티 출시!";

// 10
console.log(`최종 메뉴 수: ${menus.length}`);
