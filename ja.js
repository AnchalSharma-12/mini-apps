let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes(){

    let container = document.getElementById("notes");
    container.innerHTML="";

    notes.forEach((note,index)=>{

        let div=document.createElement("div");
        div.className="note";
        div.textContent=note;

        let delBtn=document.createElement("button");
        delBtn.textContent="Delete";

        delBtn.onclick=function(){
            deleteNote(index);
        }

        div.appendChild(delBtn);
        container.appendChild(div);

    });
}

function addNote(){

    let input=document.getElementById("noteInput");

    if(input.value==="") return;

    notes.push(input.value);

    saveNotes();
    displayNotes();

    input.value="";
}

function deleteNote(index){

    notes.splice(index,1);

    saveNotes();
    displayNotes();
}

displayNotes();

/* Dark Mode */

function toggleMode(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

}

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
}