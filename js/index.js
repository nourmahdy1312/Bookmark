var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");
var message = document.getElementById("message");
var table = document.getElementById("body-table");
var bookmarks = []
if(localStorage.getItem("bookmarks")){
    var bookmarks = JSON.parse(localStorage.getItem("bookmarks")) 
    displayBookmarks()

}

function addBookmark(){
    if(validateInputs(siteName) && validateInputs(siteUrl)){
        var book = { name:siteName.value , url : siteUrl.value} 
        bookmarks.push(book)
        localStorage.setItem("bookmarks" , JSON.stringify(bookmarks))
        displayBookmarks()
        siteName.value = ''
        siteUrl.value = ''
    }
    else{
        message.classList.remove("d-none")
    }
}

function displayBookmarks(){
    var cartona = ""
    for(var i = 0 ; i < bookmarks.length ; i++){
        cartona += `<tr>
            <td id="index" class="py-3">${i+1}</td>
            <td id="name" class="text-capitalize">${bookmarks[i].name}</td>
            <td><button onclick=visitBookmark(${i}) class="visit btn text-white"> <i class="fa-solid fa-eye pe-2"></i>Visit</button>${i+1}</td>
            <td><button onclick=deleteBookmark(${i}); class="delete btn text-white"><i class="fa-solid fa-trash-can pe-2"></i>Delete</button></td>
        </tr>`
    }
    table.innerHTML = cartona
}

function visitBookmark(index){
    window.location.href = bookmarks[index].url
}


function deleteBookmark(index){
    bookmarks.splice(index , 1)
    localStorage.setItem("bookmarks" , JSON.stringify(bookmarks))
    displayBookmarks()
}


function closeMessage(){
    message.classList.add("d-none")
}


function validateInputs(input){
    var regex = {
        siteName : /^\w{3,}$/,
        siteUr : /\bhttps?:\/\/(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z]{2,})+(?:\/[^~!@#$%^&*()\-+=\s]*)?\b/
    }

    if(regex[input.id].test(input.value)){
        input.classList.add("is-valid")
        input.classList.remove("is-invalid")
        return true
    }
    else{
        input.classList.add("is-invalid")
        input.classList.remove ("is-valid")
        return false
    }
}

