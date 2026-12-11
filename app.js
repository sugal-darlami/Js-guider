fetch("https://jsonplaceholder.typicode.com/users",{
    method: "POST",
    headers:{
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name:"Sugal",
        email: "sugal@example.com"
    })
})
    .then(response => response.json())
    .then(data => {
       
            console.log(data);
        });
    