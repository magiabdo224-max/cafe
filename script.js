const form = document.getElementById("reviewForm");
const list = document.getElementById("reviewsList");
const adminBtn = document.getElementById("adminBtn");

let isAdmin = false;
const ADMIN_PASSWORD = "1234"; // غيريها براحتك

// تحميل الآراء
window.onload = function () {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.forEach(review => addReviewToPage(review));
};

// تسجيل دخول الأدمن
adminBtn.addEventListener("click", function () {
  const password = prompt("Enter admin password:");

  if (password === ADMIN_PASSWORD) {
    isAdmin = true;
    alert("Admin mode activated");
    showDeleteButtons();
  } else {
    alert("Wrong password");
  }
});

// إضافة رأي
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  const review = {
    id: Date.now(),
    name,
    comment
  };

  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.push(review);
  localStorage.setItem("reviews", JSON.stringify(reviews));

  addReviewToPage(review);
  form.reset();
});

// عرض الرأي
function addReviewToPage(review) {
  const div = document.createElement("div");
  div.className = "review";
  div.setAttribute("data-id", review.id);

  div.innerHTML = `
    <h4>${review.name}</h4>
    <p>${review.comment}</p>
    ${isAdmin ? `<button class="delete-btn">Delete</button>` : ""}
  `;

  list.appendChild(div);
}

// إظهار أزرار الحذف
function showDeleteButtons() {
  const reviewsDivs = document.querySelectorAll(".review");
  reviewsDivs.forEach(div => {
    if (!div.querySelector(".delete-btn")) {
      const btn = document.createElement("button");
      btn.className = "delete-btn";
      btn.innerText = "Delete";
      div.appendChild(btn);
    }
  });
}

// حذف رأي
list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const reviewDiv = e.target.parentElement;
    const id = reviewDiv.getAttribute("data-id");

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews = reviews.filter(r => r.id != id);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    reviewDiv.remove();
  }
});
