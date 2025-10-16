function calcul(MF){


var d1 = document.MF.dateF.value;
var Td1 = new Date(d1);
md1  = Td1.getTime();

var d2 = document.MF.dateR.value;
var Td2 = new Date(d2);
md2  = Td2.getTime();

var diff = md2 - md1;
var resultat = diff(1000*3600*24);
document.MF.nbr.value= resultat;
}