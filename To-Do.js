const AddButtonSound = document.createElement("audio");
AddButtonSound.src = "Sound Effects/Squeaky Toy Sound Effect.mp3"
AddButtonSound.volume = 0.2;
const RemoveButtonSound = document.createElement("audio");
RemoveButtonSound.src = "Sound Effects/Delete Button Sound Effect.mp3";
RemoveButtonSound.volume = 0.2;
const CheckBoxSound = document.createElement("audio");
CheckBoxSound.src = "Sound Effects/Tick.mp3";
let newX = 0, newY = 0, startX = 0, startY = 0;

const CloseMoreAboutMeSound = document.createElement("audio");
CloseMoreAboutMeSound.src = "Sound Effects/Paper.mp3";

document.getElementById("AddButton").onclick = function () {
    const NewLiElement = document.createElement("li");
    NewLiElement.setAttribute("id","NewLiElement")
    const NewCheckBox = document.createElement("input");
    NewCheckBox.setAttribute("type","checkbox");
    const NewLabel = document.createElement("label");
    NewLabel.textContent = document.getElementById("TaskAddText").value;
    const NewLineBreak = document.createElement("br");
    NewLabel.setAttribute("for",NewCheckBox,);
    const RemoveButton = document.createElement("button");
    RemoveButton.setAttribute("class","Remove");
    RemoveButton.textContent = "🗑️";
    document.getElementById("ToDoList").append(NewLiElement)
    document.getElementById("NewLiElement").append(NewCheckBox)
    document.getElementById("NewLiElement").append(NewLabel)
    document.getElementById("NewLiElement").append(RemoveButton)
    document.getElementById("NewLiElement").append(NewLineBreak)
    AddButtonSound.currentTime = 0;
    AddButtonSound.play()
    document.getElementById("TaskAddText").value = "";
    RemoveButton.onclick = function () {
        NewCheckBox.remove();
        NewLabel.remove();
        NewLineBreak.remove();
        RemoveButton.remove();
        RemoveButtonSound.currentTime = 0;
        RemoveButtonSound.play()
}
    NewCheckBox.onclick = function () {
        CheckBoxSound.currentTime = 0;
        CheckBoxSound.play();
    }
};


document.getElementById("MoreButton").onclick = function ()  {
    document.getElementById("MoreAboutMe").setAttribute("style","display:flex")
    document.getElementById("overlay").setAttribute("style","display:block;")
};

document.getElementById("CloseMoreAboutMe").onclick = function () {
    document.getElementById("MoreAboutMe").setAttribute("style","display:none")
    CloseMoreAboutMeSound.currentTime = 3.5;
    CloseMoreAboutMeSound.play()
    document.getElementById("overlay").setAttribute("style","display:none;")
};

document.getElementById("overlay").onclick = function () {
    document.getElementById("MoreAboutMe").setAttribute("style","display:none")
    CloseMoreAboutMeSound.currentTime = 3.5;
    CloseMoreAboutMeSound.play()
    document.getElementById("overlay").setAttribute("style","display:none;")
};

document.getElementById("TaskAddText").addEventListener("keypress", function (event) {
    if (event.code === "Enter") {
        const NewLiElement = document.createElement("li");
        NewLiElement.setAttribute("id","NewLiElement")
        const NewCheckBox = document.createElement("input");
        NewCheckBox.setAttribute("type","checkbox");
        const NewLabel = document.createElement("label");
        NewLabel.textContent = document.getElementById("TaskAddText").value;
        const NewLineBreak = document.createElement("br");
        NewLabel.setAttribute("for",NewCheckBox,);
        const RemoveButton = document.createElement("button");
        RemoveButton.setAttribute("class","Remove");
        RemoveButton.textContent = "🗑️";
        document.getElementById("ToDoList").append(NewLiElement)
        document.getElementById("NewLiElement").append(NewCheckBox)
        document.getElementById("NewLiElement").append(NewLabel)
        document.getElementById("NewLiElement").append(RemoveButton)
        document.getElementById("NewLiElement").append(NewLineBreak)
        AddButtonSound.currentTime = 0;
        AddButtonSound.play()
        document.getElementById("TaskAddText").value = "";
        RemoveButton.onclick = function () {
            NewCheckBox.remove();
            NewLabel.remove();
            NewLineBreak.remove();
            RemoveButton.remove();
            RemoveButtonSound.currentTime = 0;
            RemoveButtonSound.play()
}
        NewCheckBox.onclick = function () {
            CheckBoxSound.currentTime = 0;
           CheckBoxSound.play();
}
}
});
