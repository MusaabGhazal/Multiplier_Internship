const formButton = document.querySelector(".mg--button");
const buttonText = document.querySelector(".mg--title");
var arr = [];    

formButton.addEventListener('click', () => {
    console.log("YAY");
    var textInput = document.querySelector(".mg--input").value;
    checkInput(textInput);
});

function checkInput(textInput){
    console.log(`text input is euqal to ${textInput}`);
    
    arr = textInput.split(',');
    console.log(`array is euqal to ${arr}`);
    
    arr = arr.map((e)=> {
        if(!isNaN(e)){
            return parseInt(e, 10)
        }
        else{
            console.log("ERROR");
            buttonText.innerHTML = "Please Enter Numbers ONLY!";            
        }
    });
    
    if(arr.length>=3){
        if(arr.every((e) => !isNaN(e))){
            buttonText.innerHTML = "Welcome to the Multiplier!!";
            multiplier(arr);
        }
        else{
            buttonText.innerHTML = "Please Enter Numbers ONLY!";
        }
    }
    else{
        buttonText.innerHTML = "Insert at least 3 elements";
    }
}

function multiplier(arrayInput){
    const sortedArray = arrayInput.sort((a, b) => {return b - a});
    console.log(sortedArray);
    var multipliedResult = sortedArray[0] * sortedArray[1] * sortedArray[2];
    console.log(multipliedResult);
    buttonText.innerHTML = `Result is: ${multipliedResult}`;
            
}   