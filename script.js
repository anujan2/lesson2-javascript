function multiply(a,b)
{
    var c=a*b;
    document.getElementById("ans").innerHTML="product of "+ a + " and " +b+ " is = "+ c; 
}
var res=function(a,b) {return a/b};
document.getElementById("division").innerHTML=res(10,2);