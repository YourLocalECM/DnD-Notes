var rowNum = 0;
let rowToModify = null;
let rowInformation = [];
let sharedItems = [];
let isEditing = false;
let didSaveData = false;

let characterInformation = [
    {name: "dant", color: "rgb(0, 100, 0)"},
    {name: "thor", color: "rgb(189, 183, 107)"},
    {name: "lucy", color: "rgb(255, 215, 0)"},
    {name: "sirius", color: "rgb(70, 130, 180)"},
    {name: "araphine", color: "rgb(255, 192, 203)"},
    {name: "debra", color: "rgb(255, 69, 0)"},
    {name: "kulton", color: "rgb(160, 82, 45)"}
];

var testing = true;

const saveFileVersion = 1;

const loadDataButton = document.getElementById('loadData');
const input = document.getElementById('dataInput');

window.addEventListener('beforeunload', function (event) { // Makes it so the website asks you if you are sure if you want to leave
    
    if (isEditing == false || didSaveData == true) {
        return;
    }
    
    event.preventDefault();
    event.returnValue = '';
});

function addRow(empty) {
    
    if (empty == null) {
        didSaveData = false;
    }

    rowNum += 1

    const div = document.createElement("div")
    div.id = "row" + rowNum.toString()
    div.classList.add("row")
    rowInformation.push([])
    if (!empty) {div.appendChild(newTextBox(div))}
    document.getElementById("main").appendChild(div)

    return div
    
}
function newTextBox(parent) {

    const currentRowNumber = parent.id.substring(3)
    var colorInput = document.getElementById("selectedColor");

    // -------------- Editable text -------------- //
    const text = document.createElement("p")
    text.classList.add("center-text")
    text.contentEditable = true
    text.spellcheck = false
    text.addEventListener("input", function() { // Update the text in the dictionary when user edits text

        rowInformation[currentRowNumber - 1][getIndexFromArray(currentRowNumber - 1, container)].Text = text.innerHTML
    })
    text.innerHTML = "New row"

    // -------------- Delete button -------------- //
    const deleteButton = document.createElement("button")
    deleteButton.classList.add("button")
    deleteButton.classList.add("deleteButton")
    deleteButton.classList.add("changeVisibility")
    if (isEditing) {
        deleteButton.style.display = "";
    } else {
        deleteButton.style.display = "none";
    }
    deleteButton.contentEditable = false
    deleteButton.addEventListener("click", function() { // On click self, if it is last then remove whole row
        
        //currentRowNumber = parent.id.substring(3)

        var characterEdit = document.getElementById("characterList") // Deleting characterEdit
        if (characterEdit) {characterEdit.remove()}

        if (parent.childElementCount > 1) { // Remove self
            // Finding self in array
            let index = getIndexFromArray(currentRowNumber - 1, container)
            
            if (index == null) {return}
            
            if (index == rowInformation[currentRowNumber - 1].length - 1) {

                // Move button to the next right most container
                rowInformation[currentRowNumber - 1][rowInformation[currentRowNumber - 1].length - 2].Div.appendChild(document.getElementById("addMoreTextBoxes" + currentRowNumber))
            }
            // Remove self
            rowInformation[currentRowNumber - 1].splice(index, 1)
            container.remove()

        } else { // Remove whole row
            rowInformation.splice(currentRowNumber - 1, 1)
            parent.remove()
            reorganizeRows()
        }
        console.log(rowInformation)
    })
    deleteButton.innerHTML = "X"

    // -------------- Character list -------------- //
    const characterList = document.createElement("div")
    characterList.classList.add("characterList")
    characterList.classList.add("changeColor")
    characterList.classList.add("offsetColor")
    characterList.style.backgroundColor = colorInput.value;
    // Mouse hovering
    /*characterList.addEventListener("mouseenter", function(){

        characterList.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3))";
        //characterList.style.backgroundColor = "#dedede"
        document.body.style.cursor = "pointer"
    })
    characterList.addEventListener("mouseleave", function(){

        characterList.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15))";
        //characterList.style.backgroundColor = "White"
        document.body.style.cursor = "default"
    })*/
    const centeredDiv = document.createElement("div");
    centeredDiv.style.margin = "auto";
    characterList.appendChild(centeredDiv);

    // -------------- Container -------------- //
    const container = document.createElement("div")
    container.classList.add("textBox")
    container.appendChild(characterList)
    container.appendChild(document.createElement("hr")) // Line
    container.appendChild(text)
    container.appendChild(deleteButton)
    container.addEventListener("contextmenu", function(event) {

        event.preventDefault();
        
        var newDiv = document.getElementById("characterList")

        if (newDiv) {newDiv.remove()} // Removing old div

        newDiv = document.createElement("div")
        newDiv.id = "characterList"
        newDiv.classList.add("editCharacterList")
        
        //Charcter circles
        const dant = createCharacterCircleLEGACY("dant") // Dant
        dant.addEventListener("click", function() {modifyCharacterListLEGACY("dant", centeredDiv)})
        newDiv.appendChild(dant)
        const thor = createCharacterCircleLEGACY("thor") // Thor
        thor.addEventListener("click", function() {modifyCharacterListLEGACY("thor", centeredDiv)})
        newDiv.appendChild(thor)
        const lucy = createCharacterCircleLEGACY("lucy") // Lucy
        lucy.addEventListener("click", function() {modifyCharacterListLEGACY("lucy", centeredDiv)})
        newDiv.appendChild(lucy)
        const sirius = createCharacterCircleLEGACY("sirius") // Sirius
        sirius.addEventListener("click", function() {modifyCharacterListLEGACY("sirius", centeredDiv)})
        newDiv.appendChild(sirius)
        const araphine = createCharacterCircleLEGACY("araphine") // Araphine
        araphine.addEventListener("click", function() {modifyCharacterListLEGACY("araphine", centeredDiv)})
        newDiv.appendChild(araphine)
        const debra = createCharacterCircleLEGACY("debra") // Debra
        debra.addEventListener("click", function() {modifyCharacterListLEGACY("debra", centeredDiv)})
        newDiv.appendChild(debra)
        const kulton = createCharacterCircleLEGACY("kulton") // Kulton
        kulton.addEventListener("click", function() {modifyCharacterListLEGACY("kulton", centeredDiv)})
        newDiv.appendChild(kulton)
            
        document.body.appendChild(newDiv)

        // Positioning
        var rect = container.getBoundingClientRect();
        newDiv.style.left = (rect.left + -50) + 'px';
        newDiv.style.top = rect.top + 'px';

        //currentRowNumber = parent.id.substring(3)
        rowToModify = rowInformation[currentRowNumber - 1][getIndexFromArray(currentRowNumber - 1, container)]
        if (testing) {
            console.log(rowToModify)
        }
    });
    // -------------- "Add to row" button -------------- //
    if (parent.childElementCount < 1) {

        const button = document.createElement("button") // Adds a new text in the same row
        button.id = "addMoreTextBoxes" + currentRowNumber
        button.classList.add("button")
        button.classList.add("addTextButton")
        button.classList.add("changeColor");
        button.classList.add("changeVisibility")
        if (isEditing) {
            button.style.display = "";
        } else {
            button.style.display = "none";
        }
        button.contentEditable = false
        button.style.backgroundColor = colorInput.value;
        button.addEventListener("click", function() {

           var characterEdit = document.getElementById("characterList") // Deleting characterEdit
            if (characterEdit) {characterEdit.remove()}

            parent.appendChild(newTextBox(parent))

            // Move "add" button to new textbox
            rowInformation[currentRowNumber - 1][rowInformation[currentRowNumber - 1].length - 1].Div.appendChild(button)
        })
        container.appendChild(button)
    }

    rowInformation[currentRowNumber - 1].push({Div: container, Text: "", dant: false, thor: false, lucy: false, sirius: false, araphine: false, debra: false, kulton: false})
    
    return container
}
function reorganizeRows() {
        
    var moveNumberBackAmount = 0
        
    for (let i = 1; i <= rowNum; i++) {

        const element = document.getElementById("row" + i.toString())
        
        if (element) {
                
            const rowNumber = element.id.substring(3, 4)
            element.id = "row" + (rowNumber - moveNumberBackAmount).toString()
            document.getElementById("addMoreTextBoxes" + i.toString()).id = "addMoreTextBoxes" + (rowNumber - moveNumberBackAmount).toString()
        } else {
            moveNumberBackAmount += 1
        }
    }
        
    rowNum -= moveNumberBackAmount
}
function modifyCharacterListLEGACY(characterName, characterList) {

    // Update dictionary
    if (rowToModify[characterName] == true) {
        rowToModify[characterName] = false
    } else {
        rowToModify[characterName] = true
    }
    
    // Update characterList
    characterList.replaceChildren()
    if (rowToModify.dant == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/dant.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.thor == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/thor.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.lucy == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/lucy.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.sirius == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/sirius.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.araphine == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/araphine.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.debra == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/debra.png"
        characterList.appendChild(characterImage)

    }
    if (rowToModify.kulton == true) {

        const characterImage = document.createElement("img")
        characterImage.classList.add("characterHeadMain");
        characterImage.src = "Characters/kulton.png"
        characterList.appendChild(characterImage)
    }   

}
function getCharacterHead(characterIndex) {
    const characterImage = document.createElement("img")
    characterImage.src = "Characters/"+characterInformation[characterIndex].name+".png"
    return characterImage
}
function createCharacterCircleLEGACY(characterName, filledCircle) {

    var divToReturn = null
    var color = null

    if (characterName == "dant") {
                
        divToReturn = document.createElement("div")
        color = "DarkGreen"
                
    } else if (characterName == "thor") {
                
        divToReturn = document.createElement("div")
        color = "DarkKhaki"
                
    } else if (characterName == "lucy") {
                
        divToReturn = document.createElement("div")
        color = "Gold"
                
    } else if (characterName == "sirius") {
                
        divToReturn = document.createElement("div")
        color = "SteelBlue"
                
    } else if (characterName == "araphine") {
                
        divToReturn = document.createElement("div")
        color = "Pink"
                
    } else if (characterName == "debra") {
                
        divToReturn = document.createElement("div")
        color = "OrangeRed"
                
    } else if (characterName == "kulton") {
                
        divToReturn = document.createElement("div")
        color = "Sienna"
    }

    divToReturn.classList.add("characterCircle")
    divToReturn.style.outlineColor = color
    if (filledCircle == true) {

        divToReturn.style.backgroundColor = color
    }

    return divToReturn
}
function createCharacterCircle(characterIndex, filledCircle) {

    var divToReturn = document.createElement("div")
    var color = characterInformation[characterIndex].color
    divToReturn.classList.add("characterCircle")
    divToReturn.style.outlineColor = color
    if (filledCircle == true) {

        divToReturn.style.backgroundColor = color
    }

    return divToReturn
}
function getIndexFromArray(currentRowNumber, containerToFind) {

    let index = null
    for (const CollumIndex in rowInformation[currentRowNumber]) {

        if (rowInformation[currentRowNumber][CollumIndex].Div == containerToFind) {

            index = CollumIndex
        }
    }
    return index
}
function saveData() {
    // Remove all divs from shared items
    const jsonString = JSON.stringify(
        {
            story: rowInformation,
            sharedItems: sharedItems,
            version: String(saveFileVersion),
        }
    )
    
    let fileName = prompt("Enter file name:");
    if (fileName == null) {
        return;
    } else if (fileName == "") {
        fileName = "data";
    }

    const blob = new Blob([jsonString], { type: "application/json" });

    const downloadLink = document.createElement("a");
    downloadLink.href = URL.createObjectURL(blob);
    downloadLink.download = fileName + ".json"; // Name of the downloaded file

    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    URL.revokeObjectURL(downloadLink.href); // Freeing memory

    didSaveData = true;
}
function loadData(GivenFile) {

    // Checking if file is json
    if (GivenFile && !GivenFile.name.endsWith('.json')) {

        alert("Error: Please select a .json file")
        return
    }

   const main = document.getElementById("main")
   main.replaceChildren() // Clearing everything
   rowNum = 0
   rowToModify = null
   rowInformation = []

   const newRowInformation = []

    const reader = new FileReader();
    reader.readAsText(GivenFile, 'UTF-8');
    reader.onload = function({ target }) {
        
        //resultPanel.textContent = target.result;
        const data = JSON.parse(target.result)
        if (testing) {
            console.log("Data: ")
            console.log(data)
            console.log(data.story)
        }
        if (data.version == null) { // Version 0
            // story //
            for (const rowInfoIndex in data) {
                const row = addRow(true)

                for (const CollumInfoIndex in data[rowInfoIndex]) {

                    // Creating new text box
                    const textBox = newTextBox(row)
                    row.appendChild(textBox)

                   // Add text
                   textBox.querySelector("p").innerHTML = data[rowInfoIndex][CollumInfoIndex].Text


                    // Move "add" button to new textbox
                    textBox.appendChild(document.getElementById("addMoreTextBoxes" + (Number(rowInfoIndex) + 1)))

                    // Adding the character heads
                    const centeredDiv = textBox.querySelector("div").querySelector("div");

                    rowToModify = rowInformation[rowInformation.length - 1][rowInformation[rowInformation.length - 1].length - 1]

                    for (const characterName of Object.keys(data[rowInfoIndex][CollumInfoIndex])) {

                        if (data[rowInfoIndex][CollumInfoIndex][characterName] == true) {

                            modifyCharacterListLEGACY(characterName, centeredDiv)
                        }
                    }

                    // Adding the text to the dictionary
                    rowInformation[rowInfoIndex][CollumInfoIndex].Text = data[rowInfoIndex][CollumInfoIndex].Text

                }
            }
        } else if (data.version >= 1) { // Version 1 and above
            // story //
            for (const rowInfoIndex in data.story) {
                const row = addRow(true)

                for (const CollumInfoIndex in data.story[rowInfoIndex]) {

                    // Creating new text box
                    const textBox = newTextBox(row)
                    row.appendChild(textBox)

                   // Add text
                   textBox.querySelector("p").innerHTML = data.story[rowInfoIndex][CollumInfoIndex].Text


                    // Move "add" button to new textbox
                    textBox.appendChild(document.getElementById("addMoreTextBoxes" + (Number(rowInfoIndex) + 1)))

                    // Adding the character heads
                    const centeredDiv = textBox.querySelector("div").querySelector("div");

                    rowToModify = rowInformation[rowInformation.length - 1][rowInformation[rowInformation.length - 1].length - 1]

                    for (const characterName of Object.keys(data.story[rowInfoIndex][CollumInfoIndex])) {

                        if (data.story[rowInfoIndex][CollumInfoIndex][characterName] == true) {

                            modifyCharacterListLEGACY(characterName, centeredDiv)
                        }
                    }

                    // Adding the text to the dictionary
                    rowInformation[rowInfoIndex][CollumInfoIndex].Text = data.story[rowInfoIndex][CollumInfoIndex].Text

                }
            }
            // Item information
            for (const itemInformationIndex in data.sharedItems) {
                createNewItemBox(data.sharedItems[itemInformationIndex].charIndex, data.sharedItems[itemInformationIndex].text)
            }
            // Character information
            if (data.characterInformation != null) {
                // TODO
            }
        }
    }
    reader.onerror = function() {
        alert("error reading file");
    }
}
function printData() {
    console.log(sharedItems)
}

loadDataButton.addEventListener('click', () => {
    input.click();
});
document.addEventListener("click", function() {
    var newDiv = document.getElementById("characterList")

    if (newDiv) {newDiv.remove()} // Removing old div
})

input.addEventListener('change', () => {
    if (input.files.length > 0) {
        loadData(input.files[0])
    }
}
)

// Item information

const animationDuration = 0.75;

const itemInformationBtn = document.getElementById("itemInformation");
itemInformationBtn.style.animationDuration = animationDuration + "s";
const itemInformationDiv = document.getElementById("itemInformationDiv");
itemInformationDiv.style.animationDuration = animationDuration + "s";

let itemInformationVisible = false;
let debounce = false

itemInformationBtn.addEventListener('click', () => {

    if (debounce == true) { return; };

    debounce = true
    if (itemInformationVisible == false) {
        itemInformationDiv.style.animationDirection = "normal";
        itemInformationDiv.style.animationName = "moveItemInformationDiv";
        itemInformationDiv.style.right = "10px";

        itemInformationBtn.style.animationDirection = "normal";
        itemInformationBtn.style.animationName = "moveItemInformationBtn";
        itemInformationBtn.style.right = "520px";
    } else {
        itemInformationDiv.style.animationDirection = "reverse";
        itemInformationDiv.style.animationName = "moveItemInformationDiv";
        itemInformationDiv.style.right = "-510px";

        itemInformationBtn.style.animationDirection = "reverse";
        itemInformationBtn.style.animationName = "moveItemInformationBtn";
        itemInformationBtn.style.right = "10px";
    };
    
    setTimeout(() => {
        
        itemInformationDiv.style.animationName = "";
        itemInformationBtn.style.animationName = "";
        itemInformationVisible = !itemInformationVisible;

        debounce = false;

    }, ((animationDuration + 0.1) * 1000));
});

function addNewItem(event) {
    var newDiv = document.getElementById("characterList1")

    if (newDiv) {newDiv.remove()} // Removing old div

    newDiv = document.createElement("div")
    newDiv.id = "characterList1"
    newDiv.classList.add("editCharacterList")
    
    //Charcter circles
    const char1 = createCharacterCircle(0)
    char1.addEventListener("click", function() {createNewItemBox(0); newDiv.remove()})
    newDiv.appendChild(char1)
    const char2 = createCharacterCircle(1)
    char2.addEventListener("click", function() {createNewItemBox(1); newDiv.remove()})
    newDiv.appendChild(char2)
    const char3 = createCharacterCircle(2)
    char3.addEventListener("click", function() {createNewItemBox(2); newDiv.remove()})
    newDiv.appendChild(char3)
    const char4 = createCharacterCircle(3)
    char4.addEventListener("click", function() {createNewItemBox(3); newDiv.remove()})
    newDiv.appendChild(char4)
    const char5 = createCharacterCircle(4)
    char5.addEventListener("click", function() {createNewItemBox(4); newDiv.remove()})
    newDiv.appendChild(char5)
    const char6 = createCharacterCircle(5)
    char6.addEventListener("click", function() {createNewItemBox(5); newDiv.remove()})
    newDiv.appendChild(char6)
    const char7 = createCharacterCircle(6)
    char7.addEventListener("click", function() {createNewItemBox(6); newDiv.remove()})
    newDiv.appendChild(char7)

    document.body.appendChild(newDiv)

    // Positioning
    newDiv.style.top = String(event.clientY) + "px";
    newDiv.style.left = String(event.clientX - 40) + "px";
}
function createNewItemBox(index, itemName) {
    if (itemName == null  || itemName == "") {
        itemName = "Item name"
    }
    // Container //
    const newDiv = document.createElement("div")
    newDiv.classList.add("offsetColor2")
    newDiv.classList.add("changeColor")
    newDiv.classList.add("itemInformation")
    setColorOfElement(newDiv)
    itemInformationDiv.appendChild(newDiv)
    // Character head //
    const characterHead = getCharacterHead(index)
    characterHead.classList.add("chracterHeadItemInformation")
    newDiv.appendChild(characterHead)
    // Text //
    const text = document.createElement("p");
    text.style.width = "100%"
    text.style.textAlign = "left"
    text.classList.add("center-text")
    text.contentEditable = true
    text.spellcheck = false
    text.addEventListener("input", function() {
        sharedItems[findDivInSharedItemsList(newDiv)].text = text.innerHTML
    })
    text.innerHTML = itemName
    newDiv.appendChild(text)
    // Delete button //
    const deleteButton = document.createElement("button")
    deleteButton.classList.add("button")
    deleteButton.classList.add("deleteButton-ItemInformation")
    deleteButton.classList.add("changeVisibility")
    if (isEditing) {
        deleteButton.style.display = ""
    } else {
        deleteButton.style.display = "none"
    }
    deleteButton.contentEditable = false
    deleteButton.innerHTML = "X"
    deleteButton.addEventListener("click", function() {
        newDiv.remove()
        const indexOfItem = findDivInSharedItemsList(newDiv)
        sharedItems.splice(indexOfItem, 1)
    })
    sharedItems.push({charIndex: index, text: itemName, div: newDiv}); // Add to shared item list
    newDiv.appendChild(deleteButton)
}
function findDivInSharedItemsList(div) {
    let indexToReturn = null
    sharedItems.forEach((itemInfo, index) => {
        if (itemInfo.div == div) {
            indexToReturn = index
        }
    })
    return indexToReturn
}

// Character selection
const charSelectionDiv = document.getElementById("CharacterSelection")

function toggleCharSelectionVisibility() {
    if (charSelectionDiv.style.display == "none") {
        charSelectionDiv.style.display = ""
    } else {
        charSelectionDiv.style.display = "none"
    }
}

function addNewCharacter() {
    // Container //
    const newDiv = document.createElement("div")
    newDiv.classList.add("offsetColor3")
    newDiv.classList.add("changeColor")
    newDiv.classList.add("characterInformation")
    setColorOfElement(newDiv)
    // Character head //
    //const characterHead = getCharacterHead(index)
    //characterHead.classList.add("chracterHeadItemInformation")
    //newDiv.appendChild(characterHead)
    // changing button to new div
    let button = charSelectionDiv.getElementsByTagName("button")[0]
    if (button == null) {
        button = charSelectionDiv.lastElementChild.getElementsByTagName("button")[0]
    }
    newDiv.appendChild(button)
    // Finalizing
    charSelectionDiv.appendChild(newDiv)
}

// Edit mode
const editToggleButton = document.getElementById("editModebtn")

const elements = document.querySelectorAll(".changeVisibility");
elements.forEach((el) => {
    el.style.display = "none";
});

function toggleEditMode() {
    isEditing = !isEditing;

    if (isEditing) {
        editToggleButton.style.backgroundColor = "green"
        changeVisibilityOfAll(true)
    } else {
        editToggleButton.style.backgroundColor = "white"
        changeVisibilityOfAll(false)
    }
}

function changeVisibilityOfAll(visible) {

    const elements = document.querySelectorAll(".changeVisibility");
    elements.forEach((el) => {
        if (visible) {
            el.style.display = "";
        } else {
            el.style.display = "none";
        }
    });
}