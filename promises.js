// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let operationSucces = true;
//     if (operationSucces) {
//       resolve({
//     nombre: 'Juan',
//     edad: 25,
//     ciudad: 'Celaya'
// });
//     } else {
//       reject('Fallo la operacion');
//     }
//   }, 2000);
// });

// promise
//   .then((m) => {
//     console.log(m);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//Async and await

function fetchData1() {
  fetch('https://rickandmortyapi.com/api/character')
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error));
}

async function fetchData() {
  try {
    let response = await fetch('https://rickandmortyapi.com/api/character');
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

// function buscar() {
//     fetch('https://rickandmortyapi.com/api/character')
//     .then((response) => {
//         console.log('1. Datos recibidos del servidor')
//         return response.json()
//     })
//     .then((data) => {
//         console.log('2. Datos convertidos a JSON')
//         return data.results // Solo los personajes
//     })
//     .then((personajes) => {
//         console.log('3. Filtrando personajes vivos')
//         return personajes.filter(p => p.status === 'Alive')
//     })
//     .then((vivos) => {
//         console.log('4. Obteniendo solo los nombres')
//         return vivos.map(p => p.name)
//     })
//     .then((nombres) => {
//         console.log('5. Mostrando nombres:', nombres)
//     })
//     .catch((error) => {
//         console.log('Error en algún paso:', error)
//     })
// }

const urls = [
  'https://rickandmortyapi.com/api/character',
  'https://rickandmortyapi.com/api/location',
  'https://rickandmortyapi.com/api/episode',
];

async function fetchNewData() {
    try {
        for await (let url of urls) {
            let response = await fetch(url)
            let data = await response.json()
            console.log(data);
            
        }
    } catch (error) {
        console.log(error);
        
    }
}
