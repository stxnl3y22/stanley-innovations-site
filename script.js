// Feature 1: Open and close the navigation menu on small screens
const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("nav-open");

    const menuIsOpen = navigation.classList.contains("nav-open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
  });

  // Close the menu after someone chooses a page
  navigation.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      navigation.classList.remove("nav-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

// Feature 2: Check the contact form before showing a success message
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formFeedback.textContent = "Please complete every field with valid information.";
      contactForm.reportValidity();
      return;
    }

    formFeedback.textContent = "Thanks! Your form is complete.";
    contactForm.reset();
  });
}