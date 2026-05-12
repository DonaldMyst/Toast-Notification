let toastBox = document.getElementById("toastBox");

//Queue system
let toastQueue = [];
let isShowing = false;

const messages = {
    success: `<i class="fa-solid fa-check"></i> Successfully submitted`,
    error: `<i class="fa-solid fa-xmark"></i> Please fix the error`,
    invalid: `<i class="fa-solid fa-exclamation"></i> Invalid input, check again`
};

//Initialize after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    toastBox = document.getElementById("toastBox");
})

//Main toast function 
function createToast(type, action = null) {
    if(!messages[type]) type = "success"; 

    toastQueue.push({ type, action });
    processQueue();
}

//Handle queue (one toast at a time)
function processQueue(){
    if(isShowing || toastQueue.length === 0) return;

    isShowing = true;

    let { type, action } = toastQueue.shift();

    let toast = document.createElement("div");
    toast.classList.add("toast");
    toast.innerHTML = messages[type];

    //Add type styles
    if (type === "error") toast.classList.add("error");
    if (type === "invalid") toast.classList.add("invalid");

    let timer = setTimeout(() => {
        toast.remove();
        isShowing = false;
        processQueue();
    }, 5000);

    //Add action button (undo)
    if(action) {
        let btn = document.createElement("button");
        btn.innerText = action.label;

        btn.onclick = () => {
            clearTimeout(timer);
            action.callback();
            toast.remove();
            isShowing = false;
            processQueue();
        };

        toast.appendChild(btn);
    }

    toastBox.appendChild(toast);
}

//Example: Delete with undo
function deleteItem(){
    console.log("Item deleted");

    createToast("error", {
        label: "Undo", 
        callback: () => {
            console.log("Undo delete");
        }
    });
}
