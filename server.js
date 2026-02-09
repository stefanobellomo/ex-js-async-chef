async function fetchJson(url) {
    const response = await fetch(url)
    const obj = await response.json()
    return obj
}

async function getChefBirthday(id) {
    const ricetta = await fetchJson(`https://dummyjson.com/recipes/${id}`)
    const userId = ricetta.userId
    const infoChef = await fetchJson(`https://dummyjson.com/users/${userId}`)
    const dateOfBirth = infoChef.birthDate
    return dateOfBirth
}

(async () => {
    const ricetta = await getChefBirthday(1)
    console.log(ricetta);
})()