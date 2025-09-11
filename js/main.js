// scroll top top on button click start
const scroll_up = document.getElementById("scroll-up")
scroll_up.addEventListener("click", () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
})
// scroll top top on button click end

//--------- start according 
const accordingItem = document.querySelectorAll(".according-item")
const accordingBtn = document.querySelectorAll(".according-btn")
accordingBtn.forEach((item, index) => {
    item.addEventListener("click", ((event) => {
        accordingItem.forEach(item => {
            item.setAttribute('data-open', 'false')
            item.classList.remove("active-accor")
        });
        event.currentTarget.parentNode.setAttribute('data-open', 'true')
        item.classList.add("active-accor")


    }))
})
//--------- according end 
