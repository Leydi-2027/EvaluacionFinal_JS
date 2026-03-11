// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.
let grades=[8,10,5,9,7,6]
let teachers=["Teacher Emerson","Teacher Victor","Miss Blanqui","Miss Keiry"]
let subjects=["Informatica","Ingles","Ingles","Ingles"]
// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn
let gradeInput=document.getElementById("gradeInput");
let output=document.getElementById("output");
let showGradesBtn=document.getElementById("showGradesBtn");
let averageBtn=document.getElementById("averageBtn");
let searchGradeBtn=document.getElementById("searchGradeBtn");
let teachersBtn=document.getElementById("teachersBtn");
let bestGradeBtn=document.getElementById("bestGradeBtn");
//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output
showGradesBtn.onclick=function(){

    output.textContent=""
 for (let i = 0; i < grades.length; i++) {
  
    let div=document.createElement("div")
    output.appendChild(grades)
}


}




//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

averageBtn.onclick=function() {
    output.textContent=""
    let total=0

    for(let index = 0; index < averageBtn.length; index++){
        let total()
    }
    
    
}
//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

output.textContent=""
let input= gradeInput.value;
for (let index = 0; index < array.length; index++) {
   
    
}
//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"
output.textContent=""
teachersBtn.onclick=function(){
  for (let index = 0; index < teachers.length; index++) {
    
}
  
}

//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta
output.textContent=""
let highest=grades[0]
 for (let index = 0; index < highest.length; index++) {
   
    
 }