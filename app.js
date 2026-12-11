async function getUsers(){
    const response =await fetch('https://jsonplaceholder.typicode.com/users',{
       headers:{
        "Accept": "application/json"
       }
    
    });
    const data = await response.json();
    console.log(data);

}

getUsers();