//charRemover som filteraUt _ ta bort tecken ur en text

function charRemover(character, text) {
    if (typeof character !== "string" || typeof text !== "string") {
        console.log("wrong datatype")
        return "wrong datatype";
    }
    if (character.length !== 1) {
       console.log("wrong datatype")
        return "wrong datatype";
    }
    let result = text.replaceAll(character, "");
   console.log("result:",result)
    return result;
}
// koppla funktionen til Html

function runCharRemover() {
    let char = document.getElementById("charInput").value;

    let text = document.getElementById("textInput").value;
    let output = charRemover(char, text);
    document.getElementById("result").innerText = output;

}