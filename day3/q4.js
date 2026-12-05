const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

const parseOrder = (text) => {
    try {
        json_str = JSON.parse(text);
    } catch (error) {
        console.error(`주문 읽기 실패: ${error.name}`);
        return null;
    } finally {
        console.log("주문 데이터 확인 끝");
    }
    return json_str;
};

const order1 = parseOrder(text1);

const order2 = parseOrder(text2);

console.log(order1?.customer ?? "비회원");
console.log(order1?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

const usePoint = (point, price) => {
    if (price > point) {
        throw new Error("포인트가 부족합니다.");
    } else {
        return point - price;
    }
};

try {
    let sparePoint = usePoint(10000, 4500);
    console.log(sparePoint);
    sparePoint = usePoint(5500, 9000);
    console.log(sparePoint);
} catch (error) {
    console.error(`결제 실패: ${error.message}`);
}
