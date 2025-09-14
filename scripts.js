function Book(id, title, author, number_of_pages, is_read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = id
    this.title = title
    this.author = author
    this.number_of_pages = number_of_pages
    this.is_read = is_read

}

const myLibrary = [];
let bookList = document.querySelector("#book-list")

function addBookToLibrary(title, author, number_of_pages, is_read) {
    let newBook = new Book(crypto.randomUUID(), title, author, number_of_pages, is_read)
    myLibrary.push(newBook)
    let newBookItem = document.createElement("div")
    newBookItem.setAttribute("class", "book-item")
    newBookItem.setAttribute("id", newBook.id)
    bookList.appendChild(newBookItem)

    let itemTitle = document.createElement("h3")
    itemTitle.textContent = title
    newBookItem.appendChild(itemTitle)

    let itemAuthor = document.createElement("p")
    itemAuthor.textContent = author
    newBookItem.appendChild(itemAuthor)

    let itemPages = document.createElement("p")
    itemPages.textContent = `${number_of_pages} pages`
    newBookItem.appendChild(itemPages)

    let itemRead = document.createElement("button")
    itemRead.setAttribute("class", "read")

    if (is_read) {
        itemRead.setAttribute("read", "true")
        itemRead.textContent = "Read"
    } else {
        itemRead.setAttribute("read", 'false')
        itemRead.textContent = "Not read"
    }

    itemRead.addEventListener("click", () => {
        let id = itemRead.parentElement.getAttribute("id")
        let selectedBook = myLibrary.find(e => e.id === id)
        selectedBook.is_read = selectedBook.is_read ? false : true
        if (selectedBook.is_read) {
            itemRead.setAttribute("read", "true")
            itemRead.textContent = "Read"
        } else {
            itemRead.setAttribute("read", 'false')
            itemRead.textContent = "Not read"
        }
    })

    newBookItem.appendChild(itemRead)


    let itemRemove = document.createElement("button")
    itemRemove.setAttribute("class", "remove")
    itemRemove.textContent = "Remove"

    itemRemove.addEventListener("click", () => {
        let container = itemRemove.parentElement
        let id = container.getAttribute("id")
        const index = myLibrary.findIndex(e => e.id === id);
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }

        container.remove()
    })

    newBookItem.appendChild(itemRemove)

}


let addBookBtn = document.querySelector("#add-book")
let dialog = document.querySelector("dialog")
let addBtn = document.querySelector("#add")
let closeBtn = document.querySelector("#close")
let form = document.querySelector("form")

if (addBookBtn) {
    addBookBtn.addEventListener("click", () => {
        dialog.showModal()
    })
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        dialog.close()
    })
}

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);

        addBookToLibrary(
            formData.get("new-title"),
            formData.get("new-author"),
            formData.get("new-pages"),
            formData.get("new-read") ? true : false
        );

        dialog.close();
        form.reset();
    });
}

