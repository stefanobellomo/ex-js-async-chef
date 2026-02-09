async function fetchJson(url) {
    const response = await fetch(url)
    const obj = await response.json()
    return obj
}

async function getChefBirthday(id) {

    let ricetta;
    try {
        ricetta = await fetchJson(`https://dummyjson.com/recipes/${id}`)
        userId = ricetta.userId
    } catch (error) {
        throw new Error(`Non posso recuperare la ricetta con id: ${id}`)
    }

    if (ricetta.message) {
        throw new Error(ricetta.message);
    }

    let infoChef;
    try {
        infoChef = await fetchJson(`https://dummyjson.com/users/${userId}`)
        dateOfBirth = infoChef.birthDate
    } catch (error) {
        throw new Error(`Non posso recuperare le info dello Chef`);
    }

    if (infoChef.message) {
        throw new Error(infoChef.message);
    }

    return dateOfBirth
}

(async () => {
    try {
        const ricetta = await getChefBirthday(1)
        console.log(ricetta);
    } catch (error) {
        console.log(error);
    } finally {
        console.log("operazioni terminate");
    }

})()