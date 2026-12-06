// console.log("주문 접수");

// setTimeout(() => {
//     console.log("커피 완성");
// }, 1000);

// console.log("다음 손님 받기");

function makeCoffee(menu, ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (menu === "") {
                // 주문 실패
                reject(new Error("메뉴를 선택해 주세요"));
            } else {
                // 주문 성공
                resolve(`${menu} 완성`);
            }
        }, ms);
    });
}

const main = async () => {
    console.log("커피 주문 시작");

    try {
        let result = await makeCoffee("아메리카노", 1000);
        console.log(result);

        result = await makeCoffee("카페라떼", 1500);
        console.log(result);

        result = await makeCoffee("", 500);
        console.log(result);
    } catch (error) {
        console.error(`주문 실패: ${error.message}`);
    }
};

main();
