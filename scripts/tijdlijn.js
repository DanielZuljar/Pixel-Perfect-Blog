var items = document.querySelectorAll('.tijdlijn li');

function element_in_view(element){
    var rect = element.getBoundingClientRect();

    return(
        rect.top>= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
    )
}

function call_back(){
    for(var i = 0; i < items.length; i++) {
        if(element_in_view(items[i])){
            items[i].classList.add("in-view")
        }
    }
}

window.onload = call_back;
window.onresize = call_back;
window.onscroll = call_back;

document.addEventListener('DOMContentLoaded', () => {
    element_in_view();
    call_back();
});