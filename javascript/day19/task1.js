// // const tbody = document.querySelector("tbody");
// // const y = window.fetch('task1.json');

// // y.then(response =>{
// //     return response.json()
// // }).then(data =>{
// //     data.map(({name,id,image})=>{
// //         tbody.innerHTML += `<tr>
// //         <td>${name}</td>
// //          <td>${id}</td>
// //           <td><img src="${image}"/></td>
// //         </tr>`
// //     })
// // })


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



// let arr= [1,2,3,4,5,1,2,2,8];

// let uniqueArr = arr.filter((item,index) => arr.indexOf(item) === index)
// console.log(uniqueArr);
// let uniqueArr1 =[...new Set(arr)]
// console.log(uniqueArr1);


// let str = "debugshala";
// let rev ='';
// for(let i= str.length-1; i>=0; i--){
//     rev+= str[i]
// }
// console.log(rev)


// let arr =[1 ,34,5,6,78,99,0,];
// let result = arr.sort((a,b) => b-a);
// console.log(result)

