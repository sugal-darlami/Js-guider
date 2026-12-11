async function getUsers(){
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    console.log(response.status);
    console.log(reponse.ok);
}

getUsers();