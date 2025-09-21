const bookInput = document.getElementById("book-input")
const searchBoxBtn= document.getElementById("search-box-btn")
const bookResultDiv = document.getElementById("book-result")

searchBoxBtn.addEventListener("submit", function ()){
    const bookName = cityInput.value.trim();
    
    if (!bookName) {
        alert("Vui lòng nhập tên sách!")
        return;
    }

    const url= `https://openlibrary.org/search.json?q={bookName}`
    getBooks url()
}
 
async function getBooks(url) {
    bookResultDiv.innerHTML = -"<p--"
    
}