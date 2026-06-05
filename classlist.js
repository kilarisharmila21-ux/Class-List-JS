// Add 

const openNav = document.getElementById("open")
const closeNav = document.getElementById("close")

const sideNavBar = document.querySelector(".sidebar")

closeNav.addEventListener('click', closeSideNavBar)

function closeSideNavBar() {
    sideNavBar.classList.add("apple")
    document.querySelector(".apple").style.display = "none"
}

openNav.addEventListener('click', openSideNavBar)

function openSideNavBar() {
    sideNavBar.classList.remove("apple")
    sideNavBar.style.display = "block"
}


// Remove

// in remove method want to type remove in the place of add in closebutton in in js and change the apple name into sidebar
// because want to remobe bg color of the sidebar when we click the closebutton in output page



// Toggle = ( keep the only close button in html code and remove the open button and make the cls name in css with display none)
// make the past lines into command lines before executing this code.


const closeNav = document.getElementById("close")

const sideNavBar = document.querySelector(".sidebar")

closeNav.addEventListener('click', closeSideNavBar)

function closeSideNavBar() {
    sideNavBar.classList.toggle("mango")
}



// contains = ( check the class name and display the true or false - boolean )


// replace = ( replace the cls name with present cls name )