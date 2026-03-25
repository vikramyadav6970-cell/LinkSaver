const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl= document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const saveTabBtn = document.getElementById("tab-btn")

let myLeads = []

//document.addEventListener("DOMContentLoaded",renderList())
if(myLeads){
    renderList()
}

inputBtn.addEventListener("click", function(){
    myLeads.push(inputEl.value)
    localStorage.setItem("myLeadslocal",JSON.stringify(myLeads))
    renderList()
})

function renderList(){
    myLeads= JSON.parse(localStorage.getItem("myLeadslocal")) || []
    ulEl.innerHTML=""
    for(let i=0;i<myLeads.length;i++){
    ulEl.innerHTML+= `<li> 
                        <a href="${myLeads[i]}" target= "_blank">${myLeads[i]}</a> 
                    </li>`
    inputEl.value=""
}
}

deleteBtn.addEventListener("click", function(){
    localStorage.clear()
    renderList()
})

saveTabBtn.addEventListener("click", function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
    myLeads.push(tabs[0].url)
    localStorage.setItem("myLeadslocal",JSON.stringify(myLeads))
    renderList()
    })
})