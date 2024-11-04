export async function decypherParchmentApi() {
    try {

        // Get url content from the API url of the parchment
        let urlToResolve = "" + await getUrl();

        console.log("url initial value --> "+ urlToResolve);

        // Delete all the 'space' from the text given, using the replace method
        urlToResolve = urlToResolve.replaceAll(" ", "");
        // Delete all the 'comas' from the text given, using the replace method
        urlToResolve = urlToResolve.replaceAll(",", "");
        // Split the string using the '"', and get the second part that is the content we want to get
        const urlSplitedIntoParts = urlToResolve.split("\"")[1];

        
        console.log("url splited 1 part --> "+ urlSplitedIntoParts);

        // Create the variable to save the correct url there
        let theValidUrl = "";

        // Run the string from the end to the beginning and add the letter to the variable "theValidUrl"
        for (let i = urlSplitedIntoParts.length -1; i >= 0; i--) {
            const letter = urlSplitedIntoParts[i];
            theValidUrl += letter;
        }

        console.log("The valid url --> "+ theValidUrl);
        return theValidUrl;

        // // Get the data of the url if there url that we get is valid
        // const result = await getIngredientsData(theValidUrl);
        // console.log(JSON.stringify(result));
        

    } catch (error) {
        console.log(error.message);
    }

}



async function getUrl() {
    try {

        const result = await fetch('https://gist.githubusercontent.com/oscar1771/3dc89e1e54890ca8eaefe3c7ddf8778e/raw/c2bf33dd6f122eb461117de67ea8060ecf688141/message.txt');
        return (result.text());
    } catch (error) {
        console.log(error.message);
    }
}