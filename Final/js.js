const contenedor = document.getElementById("contenedor");

//CATEGORIA
function cargarCategoria(categoria){
fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoria}`)
.then(res => res.json())
.then(data => {
contenedor.innerHTML = "";

data.meals.forEach(comida => {

contenedor.innerHTML += `

<div class="card" onclick="verDetalle('${comida.idMeal}')">
<img src="${comida.strMealThumb}" alt="${comida.strMeal}">
<h3>${comida.strMeal}</h3>
</div>
`;

});
});
}

//POR NOMBRE
function buscarComida(){
const nombre = document.getElementById("buscarInput").value;
fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nombre}`)
.then(res => res.json())
.then(data => {

contenedor.innerHTML = "";

if(data.meals){
data.meals.forEach(comida => {

contenedor.innerHTML += `

<div class="card" onclick="verDetalle('${comida.idMeal}')">
<img src="${comida.strMealThumb}">
<h3>${comida.strMeal}</h3>
</div>
`;
});

}else{
contenedor.innerHTML = "<p>No se encontraron resultados</p>";
}
});
}

//ID
function verDetalle(id){
fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
.then(res => res.json())
.then(data => {
const comida = data.meals[0];
alert(
"Nombre: " + comida.strMeal +
"\n\nCategoria: " + comida.strCategory +
"\n\nInstrucciones: " + comida.strInstructions.substring(0,300) + "..."
);
});
}


function abrirReserva(){
document.getElementById("modalReserva").style.display = "flex";
}

function cerrarReserva(){
document.getElementById("modalReserva").style.display = "none";
}
