function sayhi(){
    console.log('hi');
}
sayhi();

function callFunction(fun){

    fun();
}

var sayBye = function(){

    console.log('bye');
}
callFunction(sayBye);