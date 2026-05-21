document.addEventListener("DOMContentLoaded", () => {

    /*==================== MOBILE MENU ====================*/
    const navMenu = document.getElementById('nav-menu'),
          navToggle = document.getElementById('nav-toggle'),
          navClose = document.getElementById('nav-close');

    // OPEN MENU
    if(navToggle){
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // CLOSE MENU
    if(navClose){
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // REMOVE MENU MOBILE
    const navLink = document.querySelectorAll('.nav__link');

    function linkAction(){
        navMenu.classList.remove('show-menu');
    }

    navLink.forEach(n => n.addEventListener('click', linkAction));



    /*==================== QUALIFICATION / INTERNSHIP TABS ====================*/
    const tabs = document.querySelectorAll('[data-target]');
    const tabContents = document.querySelectorAll('[data-content]');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {

            const target = document.querySelector(tab.dataset.target);

            // REMOVE ACTIVE CONTENT
            tabContents.forEach((content) => {
                content.classList.remove('qualification__active');
            });

            // SHOW CURRENT CONTENT
            target.classList.add('qualification__active');

            // REMOVE ACTIVE BUTTON
            tabs.forEach((tab) => {
                tab.classList.remove('qualification__active');
            });

            // ACTIVE CURRENT BUTTON
            tab.classList.add('qualification__active');
        });
    });



    /* ==================== SERVICES MODAL ==================== */
    const modalViews = document.querySelectorAll('.services__modal');
    const modalBtns = document.querySelectorAll('.services__button');
    const modalCloses = document.querySelectorAll('.services__modal-close');

    modalBtns.forEach((btn, i) => {
        btn.addEventListener('click', () => {
            modalViews[i].classList.add('active-modal');
        });
    });

    modalCloses.forEach((closeBtn) => {
        closeBtn.addEventListener('click', () => {
            modalViews.forEach(view => view.classList.remove('active-modal'));
        });
    });



    /* ==================== THEME TOGGLE ==================== */
    const themeButton = document.getElementById('theme-button');
    const darkTheme = 'dark-theme';
    const iconTheme = 'uil-sun';

    const selectedTheme = localStorage.getItem('selected-theme');

    if (selectedTheme === 'dark') {
        document.body.classList.add(darkTheme);

        if(themeButton){
            themeButton.classList.add(iconTheme);
        }
    }

    if(themeButton){
        themeButton.addEventListener('click', () => {

            document.body.classList.toggle(darkTheme);
            themeButton.classList.toggle(iconTheme);

            const currentTheme =
                document.body.classList.contains(darkTheme)
                    ? 'dark'
                    : 'light';

            localStorage.setItem('selected-theme', currentTheme);
        });
    }



    /* ==================== PROJECT MODAL ==================== */
    const projectModal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-description");
    const closeProjectModal = document.getElementById("modal-close");

    const projectData = {

    1: {
        title: "Smart Event Management & Analytics Platform (MERN Stack Project)",

        description: `
This is a full-featured event management web application designed for creating, managing, and analyzing events efficiently. It provides a role-based system for Admins and Users with a modern, responsive UI.

KEY FEATURES:

• User authentication (JWT-based login/signup)

• Role-based dashboards (Admin & User)

• Event CRUD operations
(Create, Read, Update, Delete)

• Event registration system for attendees

• Advanced search, filtering, and sorting

• Analytics dashboard with charts
(attendance, popularity)

• Pagination and optimized data loading


TECH STACK:

React.js,
Node.js,
Express.js,
MongoDB,
Redux Toolkit,
Chart.js,
Tailwind CSS
`
    },



    2: {
        title: "Freelancer & Client Marketplace Platform",

        description: `
A web-based platform that connects freelancers with clients, enabling seamless job posting, project management, and collaboration between users.

KEY FEATURES:

• Separate dashboards for Freelancers & Clients

• Job/project posting and bidding system

• Profile creation and portfolio showcase

• Secure authentication system

• Project tracking and status updates

• Payment-ready structure
(future enhancement)


TECH STACK:

React.js,
Node.js,
Express.js,
MongoDB,
Context API / Redux,
Tailwind CSS
`
    },



    3: {
        title: "HorizonQuest Adventure Travel Platform",

        description: `
A modern travel and adventure discovery platform designed to help users explore curated travel packages, destinations, and experiences.

KEY FEATURES:

• Explore curated travel packages

• Booking system for adventure trips

• Destination listings with detailed views

• Travel inspiration and content sections

• Responsive and visually engaging UI

• User-friendly navigation and design system


TECH STACK:

React.js,
Node.js,
MongoDB,
Express.js,
CSS / Tailwind
`
    },



    4: {
        title: "Crop Disease Detection System (Deep Learning Project)",

        description: `
A research-based machine learning system designed to detect plant diseases from leaf images using deep learning techniques.

KEY FEATURES:

• Image-based crop disease detection

• CNN-based deep learning model for classification

• Transfer learning using pre-trained models
(VGG / ResNet)

• Automatic feature extraction from images

• Improved accuracy compared to traditional ML methods

• Research gap analysis and performance evaluation


TECH STACK:

Python,
TensorFlow / Keras,
CNN,
OpenCV
`
    }

};
    document.querySelectorAll(".projects__button").forEach(btn => {

        btn.addEventListener("click", () => {

            const id = btn.getAttribute("data-project");

            modalTitle.textContent = projectData[id].title;
            modalDesc.textContent = projectData[id].description;

            projectModal.classList.add("active-modal");
        });
    });

    if(closeProjectModal){
        closeProjectModal.addEventListener("click", () => {
            projectModal.classList.remove("active-modal");
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === projectModal) {
            projectModal.classList.remove("active-modal");
        }
    });

}); 
/* ==================== THEME TOGGLE ==================== */
    const themeButton = document.getElementById('theme-button');
    const darkTheme = 'dark-theme';
    const iconTheme = 'uil-sun';

    const selectedTheme = localStorage.getItem('selected-theme');

    if (selectedTheme === 'dark') {
        document.body.classList.add(darkTheme);
        themeButton.classList.add(iconTheme);
    }

    themeButton.addEventListener('click', () => {
        document.body.classList.toggle(darkTheme);
        themeButton.classList.toggle(iconTheme);

        const currentTheme = document.body.classList.contains(darkTheme) ? 'dark' : 'light';
        localStorage.setItem('selected-theme', currentTheme);
    });