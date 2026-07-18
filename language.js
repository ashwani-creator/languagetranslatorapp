// Selecting all required elements
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const clearBtn = document.getElementById("clearBtn");

// Translate text
translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    outputText.value = "Translating...";

    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        outputText.value = data.responseData.translatedText;

    } catch (error) {

        outputText.value = "Translation failed. Please check your internet connection.";

    }

});

// Swap languages
swapBtn.addEventListener("click", () => {

    let tempLanguage = sourceLanguage.value;
    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = tempLanguage;

    let tempText = inputText.value;
    inputText.value = outputText.value;
    outputText.value = tempText;

});

// Copy translated text
copyBtn.addEventListener("click", () => {

    if (outputText.value === "") {
        alert("Nothing to copy!");
        return;
    }

    navigator.clipboard.writeText(outputText.value);

    alert("Translation copied successfully!");

});

// Speak translated text
speakBtn.addEventListener("click", () => {

    if (outputText.value === "") {
        alert("Nothing to speak!");
        return;
    }

    const speech = new SpeechSynthesisUtterance(outputText.value);

    speech.lang = targetLanguage.value;

    window.speechSynthesis.speak(speech);

});

// Clear text
clearBtn.addEventListener("click", () => {

    inputText.value = "";
    outputText.value = "";

});