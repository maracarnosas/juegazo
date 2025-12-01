// Constante con el mapa fijo (25x25)


// 0 = vacío
// 1 = muro sólido
// 2 = camino
// 3 = ladrillo destructible
// 4 = agua
// 5 = base/objetivo


const MAP_DATA = {
  
  1: [
// camino abierto
// agua en el centro
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],// base protegida
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // fila superior: muro
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],// camino abierto
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // ladrillos y huecos
  [1,1,1,1,1,1,1,100,1,1,1,1,1,1,1,1,1,1,1,1], // agua en el centro
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // fila superior: muro
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,150,1,1,1,1],// camino abierto
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,150,1,1,1,1], // ladrillos y huecos
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // agua en el centro
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],// base protegida
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // fila superior: muro

]


};



/*


*/