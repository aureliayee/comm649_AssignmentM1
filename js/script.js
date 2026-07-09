// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
let form = document.querySelector('#addForm')
let empList = document.querySelector('#employees')

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let empCountOutput = document.querySelector('#empCount')
let empCount = 0
empCountOutput.value = empCount

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    // PREVENT FORM SUBMISSION
    e.preventDefault()

    // GET THE VALUES FROM THE TEXT BOXES
    let id = document.querySelector('#id').value
    let name = document.querySelector('#name').value
    let extension = document.querySelector('#extension').value
    let email = document.querySelector('#email').value
    let department = document.querySelector('#department').value

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    let row = empList.insertRow()

    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    let cellID = row.insertCell()
    let cellNAME = row.insertCell()
    let cellEXT = row.insertCell()
    let cellEMAIL = row.insertCell()
    let cellDEPT = row.insertCell()

    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    let textID = document.createTextNode(id)
    let textNAME = document.createTextNode(name)
    let textEXT = document.createTextNode(extension)
    let textEMAIL = document.createTextNode(email)
    let textDEPT = document.createTextNode(department)
    cellID.appendChild(textID)
    cellNAME.appendChild(textNAME)
    cellEXT.appendChild(textEXT)
    cellEMAIL.appendChild(textEMAIL)
    cellDEPT.appendChild(textDEPT)

    // CREATE THE DELETE BUTTON
    let deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn btn-danger btn-sm float-end delete'
    let textDelete = document.createTextNode('X')
    deleteBtn.appendChild(textDelete)
    let cellDELETE = row.insertCell()
    cellDELETE.appendChild(deleteBtn)

    // RESET THE FORM
    form.reset()

    // SET FOCUS BACK TO THE ID TEXT BOX
    document.querySelector("#id").focus()

    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    empCount++
    empCountOutput.value = empCount
})

// DELETE EMPLOYEE

empList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        if (confirm('Are you sure you want to delete this task?')) {
            empList.deleteRow(e.target.closest('tr').rowIndex);
            empCount--
            empCountOutput.value = empCount
        }
    }
})