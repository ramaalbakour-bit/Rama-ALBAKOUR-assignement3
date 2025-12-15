let cat = {alive:true,
           name:"Gustav"
}

//Funktionen som ska köras när man trycker knappen

function catButton() {
//slumpa om katten liver eller död (50/50)

cat.alive= Math.random() <0.5;
 
if (cat.alive) {
    alert(cat.name + "is alive!")
    console.log(cat.name + "is alive!");
}
else {
    alert(cat.name + "is dead!")
    console.log(cat.name + "is dead!");
}
}

