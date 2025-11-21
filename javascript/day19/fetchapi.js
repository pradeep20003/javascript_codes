const tbody = document.querySelector("tbody");
console.log(tbody)

const x= fetch("https://api.github.com/users")

x.then(response =>{
    return response.json();
}).then(data =>{

    data.map(({id,login,avatar_url})=>{
        tbody.innerHTML += `<tr>
        <td>${id}</td>
         <td>${login}</td>
          <td><img src=${avatar_url}/></td>
        </tr>`
    })
})