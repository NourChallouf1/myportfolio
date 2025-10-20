// script.js
// Robot interaction
const robot = document.querySelector('.robot-wrapper');
const robotMessage = document.getElementById('robotMessage');

robot.addEventListener('click', () => {
    robotMessage.classList.add('show');
    setTimeout(() => {
        robotMessage.classList.remove('show');
    }, 3000);
});

// Show robot message on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        robotMessage.textContent = "Explore my profile 😊";
        robotMessage.classList.add('show');
        
        setTimeout(() => {
            robotMessage.classList.remove('show');
            
            setTimeout(() => {
                robotMessage.textContent = "👍 Check out my projects";
                robotMessage.classList.add('show');
                
                setTimeout(() => {
                    robotMessage.classList.remove('show');
                }, 3000);
            }, 1000);
        }, 3000);
    }, 1000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const header = document.getElementById('header');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});