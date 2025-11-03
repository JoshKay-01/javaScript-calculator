let evaluate =document.querySelector("#display");
function calculate(number) {
        evaluate.value = evaluate.value + number;
        console.log(evaluate.value)
}
// NOTE THESE FOLLOWING 3 WAYS OF DECLARING A FUNCTION BELOW

// FUNCTION DECLARATION ONE 
function result(){
        try{// the evaluate.value property is important for the eval function to work
                evaluate.value = eval(evaluate.value);
        }
        catch(reject) {//the argument is just any variable name
                evaluate.value = "Error";
        }
}
// FUNCTION DECLARATION TWO
const clr = function(){ 
        evaluate.value = "";
};

// FUNCTION DECLARATION THREE
const del =()=>{
        evaluate.value= evaluate.value.slice(0, -1);
}
