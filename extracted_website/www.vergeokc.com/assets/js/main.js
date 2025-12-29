// CHANGE HEADER HIGH ON SCROLL
const header = document.querySelector('header')
window.addEventListener('scroll', function() {
    if (!window.matchMedia("(max-width: 1000px)").matches) {
        if (window.scrollY > 60) {
            header.style.paddingTop = '10px'
            document.querySelector('.top-line').style.paddingBottom = '10px'
            document.querySelector('.bottom-line').style.padding = '16px 0'
        } else {
            header.style.paddingTop = '40px'
            document.querySelector('.top-line').style.paddingBottom = '30px'
            document.querySelector('.bottom-line').style.padding = '30px 0'
        }
    }
})

// MOBILE MENU (SHOW/HIDE)
let burger = document.getElementById('burger'),
    nav = document.getElementById('nav')
burger.addEventListener('click', function(e) {
    this.classList.toggle('is-open')
    nav.classList.toggle('is-open')
})
// HIDE MOBILE MENU ON CLICK
window.onload = function() {
    if (document.documentElement.clientWidth < 1000) {
        let anchors = document.getElementsByClassName("menu-item")
        for (let i = 0; i < anchors.length; i++) {
            let anchor = anchors[i]
            anchor.onclick = function() {
                document.getElementById('burger').classList.remove("is-open")
                document.getElementById('nav').classList.remove("is-open")
            }
        }
    }
}


document.addEventListener("DOMContentLoaded", function() {
    var select = document.querySelector('.custom-select select');
    var optionsContainer = document.querySelector('.custom-select .select-options');
    var styledSelect = document.querySelector('.custom-select .select-styled');

    // Update styled select text when an option is selected
    select ? .addEventListener('change', function() {
        styledSelect.querySelector('span').textContent = select.options[select.selectedIndex].textContent;
        styledSelect.querySelector('span').classList.add('open');
        optionsContainer.classList.remove('open');
    });

    // Toggle options visibility when styled select is clicked
    styledSelect ? .addEventListener('click', function() {
        optionsContainer.classList.toggle('open');
    });

    // Close options when clicking outside the select
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.custom-select')) {
            optionsContainer ? .classList.remove('open');
        }
    });

    // Handle option selection
    optionsContainer ? .addEventListener('click', function(e) {
        if (e.target.tagName === 'LI') {
            var value = e.target.dataset.value;
            select.value = value;
            var event = new Event('change');
            select.dispatchEvent(event);
            styledSelect.querySelector('span').textContent = e.target.textContent;
            optionsContainer.classList.remove('open'); // Close options after selection
        }
    });
});

const sliderLogos = new Swiper(".logos__slider", {
    slidesPerView: 3,
    spaceBetween: 150,

    breakpoints: {
        320: {
            spaceBetween: 32,
        },
        800: {
            spaceBetween: 80,
        },
        1200: {
            spaceBetween: 150,
        },
    }
});

const sliderTestimonials = new Swiper(".testimonials__slider", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    navigation: {
        nextEl: '.testimonials .swiper-button-next',
        prevEl: '.testimonials .swiper-button-prev',
    },
});

const sliderLocation = new Swiper(".bottom-location__slider", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    pagination: {
        el: '.location .swiper-pagination',
        type: 'bullets',
        clickable: 'true'
    },
    navigation: {
        nextEl: '.location .swiper-button-next',
        prevEl: '.location .swiper-button-prev',
    },
});

const sliderPrivate = new Swiper(".office-slider", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    navigation: {
        nextEl: '.office-first .swiper-button-next',
        prevEl: '.office-first .swiper-button-prev',
    },
});

const sliderCoworking = new Swiper(".coworking-spaces__slider", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    navigation: {
        nextEl: '.coworking-spaces .swiper-button-next',
        prevEl: '.coworking-spaces .swiper-button-prev',
    },
});



// TABS
function activeTab() {
    let tabsBtns = document.querySelectorAll('.tabs-header__btn')
    let tabsbody = document.querySelectorAll('.tabs__body')

    if (tabsBtns) {
        tabsBtns.forEach(item => {
            item.addEventListener('click', function() {
                removeClassActive(tabsBtns, 'active-tab')
                removeClassActive(tabsbody, 'active-tab-body')
                this.classList.add('active-tab')

                let index = this.dataset.tab

                let body = document.querySelector(`.tabs-body-${index}`)

                if (body) {
                    body.classList.add('active-tab-body')
                }
            })
        })
    }
}

function removeClassActive(list, cls) {
    list.forEach(item => {
        item.classList.remove(cls)
    })
}

activeTab()




// OPEN MODAL WINDOW
// Get the modal
const modal = document.querySelector(".modal");

// Get the button that opens the modal
const openModal = document.querySelectorAll('.open-modal')

// Get the <span> element that closes the modal
const closeModal = document.querySelector('.modal-close')

// When the user clicks on the button, open the modal
openModal.forEach(open => {
    open.addEventListener('click', function() {
        modal.style.display = 'flex';
    });
});

// When the user clicks on <span> (x), close the modal
closeModal.onclick = function() {
    modal.style.display = "none"
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none"
    }
}