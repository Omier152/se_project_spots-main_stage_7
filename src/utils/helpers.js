export function setButtonText(btn,
    isLoading, 
    LoadingText = "Saving...", 
    defaultText = "Save"){
    if(isLoading){
        //set the loading text
        console.log(`Setting text to ${LoadingText}`);
        btn.textContent = LoadingText;
    }
    else{
        //set nonLoading tesxxt
        console.log(`Setting text to ${defaultText}`);
        btn.textContent = defaultText;
    }
}