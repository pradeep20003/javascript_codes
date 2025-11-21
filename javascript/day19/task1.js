const tbody = document.querySelector("tbody");
const y = window.fetch('task1.json');

y.then(response =>{
    return response.json();
}).then(data =>{
    data.map(({name,id,image})=>{
        tbody.innerHTML += `<tr>
        <td>${name}</td>
         <td>${id}</td>
          <td><img src="${image}"/></td>
        </tr>`
    })
})


// const tbody = document.querySelector("tbody");
// window.fetch('task1.json')
//   .then(response => response.json())
//   .then(data => {
//     data.forEach(({name, id, image}) => {
//       tbody.innerHTML += `
//         <tr>
//           <td>${name}</td>
//           <td>${id}</td>
//           <td><img src="${image}" alt="${name}" style="max-width:100px; height:auto;"></td>
//         </tr>
//       `;
//     });
//   })
//   .catch(err => {
//     console.error("Error loading JSON or images:", err);
//   });
