const url = "https://jsonplaceholder.typicode.com/todos/1";
const doFetch = async (url) => {
    const response = await fetch(url).then((res) => res.json());
    // resJson = res.json();
    console.log(response);
    console.log(response.title);
    console.log(response.completed);
};
doFetch(url);
