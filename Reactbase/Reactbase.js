const fetchdata = async(id) => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()
    console.log(data)
}
fetchdata()

const tUpper = (text) => text.toUpperCase();
console.log(tUpper("i am going to be a react developer"));



