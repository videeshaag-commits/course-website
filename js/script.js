function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function searchCourses() {
  let input = document.getElementById("search").value.toLowerCase();
  let courses = document.getElementsByClassName("course");

  for (let c of courses) {
    c.style.display = c.innerText.toLowerCase().includes(input) ? "block" : "none";
  }
}

function addToWishlist(course) {
  let list = JSON.parse(localStorage.getItem("wishlist")) || [];
  list.push(course);
  localStorage.setItem("wishlist", JSON.stringify(list));
  alert("Added ❤️");
}

function loadWishlist() {
  let list = JSON.parse(localStorage.getItem("wishlist")) || [];
  let ul = document.getElementById("wishlist");

  if (ul) {
    ul.innerHTML = "";
    list.forEach(item => {
      let li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
  }
}

function signup() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  localStorage.setItem("email", email);
  localStorage.setItem("pass", pass);
  alert("Signup success!");
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPassword").value;

  if (email === localStorage.getItem("email") &&
      pass === localStorage.getItem("pass")) {
    alert("Login success!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid");
  }
}

function viewCourse(course) {
  localStorage.setItem("course", course);
  window.location.href = "course-details.html";
}

function loadCourse() {
  let title = document.getElementById("title");
  if (title) {
    title.innerText = localStorage.getItem("course");
  }
}

function rate(n) {
  document.getElementById("ratingResult").innerText =
    "You rated " + n + " ⭐";
}

function addReview() {
  let text = document.getElementById("reviewInput").value;
  let list = JSON.parse(localStorage.getItem("reviews")) || [];
  list.push(text);
  localStorage.setItem("reviews", JSON.stringify(list));
  loadReviews();
}

function loadReviews() {
  let list = JSON.parse(localStorage.getItem("reviews")) || [];
  let ul = document.getElementById("reviewsList");

  if (ul) {
    ul.innerHTML = "";
    list.forEach(r => {
      let li = document.createElement("li");
      li.textContent = r;
      ul.appendChild(li);
    });
  }
}

function submitForm() {
  alert("Message sent!");
  return false;
}

window.onload = function () {
  loadWishlist();
  loadCourse();
  loadReviews();
};