if (!window.docx) {
    console.error("The docx library did not load properly.");
    alert("Error: The docx library did not load. Check the network or script order.");
} else {
    console.log("The docx library loaded successfully.");
}

// Character mapping for Latin to Georgian (as defined previously)
const latinToGeorgianChars = {
    "a": "ა", "A": "ა", "b": "ბ", "B": "ბ", "g": "გ", "G": "გ",
    "d": "დ", "D": "დ", "e": "ე", "E": "ე", "v": "ვ", "V": "ვ",
    "z": "ზ", "T": "თ", "i": "ი", "I": "ი", "k": "კ", "K": "კ",
    "l": "ლ", "L": "ლ", "m": "მ", "M": "მ", "n": "ნ", "N": "ნ",
    "o": "ო", "O": "ო", "p": "პ", "P": "პ", "J": "ჟ", "r": "რ",
    "s": "ს", "t": "ტ", "u": "უ", "U": "უ", "f": "ფ", "F": "ფ",
    "q": "ქ", "Q": "ქ", "R": "ღ", "y": "ყ", "Y": "ყ", "S": "შ",
    "C": "ჩ", "c": "ც", "Z": "ძ", "w": "წ", "W": "ჭ", "x": "ხ",
    "X": "ხ", "j": "ჯ", "J": "ჯ", "h": "ჰ", "H": "ჰ"
};

// Get DOM elements
const latinText = document.getElementById("latinText");
const georgianText = document.getElementById("georgianText");
const translateButton = document.getElementById("translateButton");
const fileInput = document.getElementById("fileInput");
const uploadButton = document.getElementById("uploadButton");
const downloadButton = document.getElementById("downloadButton");
const notification = document.getElementById("successNotification");

// Translation function
function translateText(text) {
    let translatedText = "";
    for (let char of text) {
        translatedText += latinToGeorgianChars[char] || char;
    }
    return translatedText;
}

// Translate button for textarea input
translateButton.addEventListener("click", () => {
    const inputText = latinText.value;
    georgianText.value = translateText(inputText);
    showNotification("Translation Successful!");
});

// Show notification
function showNotification(message) {
    notification.textContent = message;
    notification.style.display = 'block';
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// File upload and translate
uploadButton.addEventListener("click", () => {
    const file = fileInput.files[0];
    if (file) {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        if (fileExtension === 'txt') {
            handleTextFile(file);
        } else if (fileExtension === 'pdf') {
            handlePDFFile(file);
        } else if (fileExtension === 'docx') {
            handleDocxFile(file);
        } else {
            showNotification("Unsupported file format. Please upload a .txt, .pdf, or .docx file.");
        }
    } else {
        showNotification("Please select a file first.");
    }
});

// Handle .txt files
function handleTextFile(file) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const fileContent = event.target.result;
        const translatedContent = translateText(fileContent);
        georgianText.value = translatedContent;

        // Enable download button after translation
        downloadButton.style.display = 'block';
        downloadButton.onclick = () => downloadFile(translatedContent, 'translated_file.txt');
    };
    reader.readAsText(file);
    showNotification("File uploaded and translated!");
}

// Handle .pdf files
function handlePDFFile(file) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const typedarray = new Uint8Array(event.target.result);
        pdfjsLib.getDocument(typedarray).promise.then(pdf => {
            let textContent = "";
            let pagesPromises = [];
            for (let i = 0; i < pdf.numPages; i++) {
                pagesPromises.push(pdf.getPage(i + 1).then(page => {
                    return page.getTextContent().then(text => {
                        text.items.forEach(item => textContent += item.str + " ");
                    });
                }));
            }
            Promise.all(pagesPromises).then(() => {
                const translatedContent = translateText(textContent);
                georgianText.value = translatedContent;

                // Enable download button after translation
                downloadButton.style.display = 'block';
                downloadButton.onclick = () => downloadFile(translatedContent, 'translated_file.pdf');
            });
        });
    };
    reader.readAsArrayBuffer(file);
    showNotification("PDF uploaded and translated!");
}

// Handle .docx files
function handleDocxFile(file) {
    const reader = new FileReader();
    reader.onload = function(event) {
        mammoth.extractRawText({ arrayBuffer: event.target.result })
            .then(result => {
                const translatedContent = translateText(result.value);
                georgianText.value = translatedContent;

                // Enable download button after translation
                downloadButton.style.display = 'block';
                downloadButton.onclick = () => downloadFile(translatedContent, 'translated_file.docx');
            })
            .catch(() => showNotification("Error processing .docx file."));
    };
    reader.readAsArrayBuffer(file);
    showNotification("DOCX uploaded and translated!");
}


function downloadFile(content, filename) {
    const fileExtension = filename.split('.').pop().toLowerCase();

    if (fileExtension === "docx") {
        // Check if docx library is available
        if (window.docx) {
            const { Document, Paragraph, Packer } = window.docx;

            const doc = new Document({
                sections: [
                    {
                        properties: {},
                        children: [
                            new Paragraph({
                                text: content,
                                font: {
                                    name: 'Nunito'
                                }
                            })
                        ]
                    }
                ]
            });

            // Convert to Blob and trigger download
            Packer.toBlob(doc).then((blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = filename;
                link.click();
                URL.revokeObjectURL(url);
            });
        } else {
            console.error("The docx library is not loaded.");
            showNotification("Error: docx library not loaded. Cannot create .docx file.");
        }
    } else {
        // Handle .txt or other plain text formats as before
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    }
}



