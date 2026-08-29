// popup

const popup = document.querySelector("#popup");
setTimeout(() => {
  popup.classList.add("popup");
}, 3000);

function closePopup() {
  popup.classList.remove("popup");
}
popup.addEventListener("click", closePopup);

//Burger Menu
const burger = document.querySelector("#burger");
function menu() {
  const navItems = document.querySelectorAll(".nav-item");
  for (const navItem of navItems) {
    if (navItem.classList.contains("nav-item-show")) {
      navItem.classList.remove("nav-item-show");
    } else {
      navItem.classList.add("nav-item-show");
    }
  }
}
burger.addEventListener("click", menu);

// comments
const commentList = [
  {
    name: "پیمان",
    content:
      "غذاها واقعاً خوش‌طعم بودن، مخصوصاً برگر و سوخاری. کیفیت مواد اولیه خوب بود و نوشیدنی‌ها هم کنار غذا خیلی می‌چسبید در کل تجربه خیلی خوبی بود.",
    image: "peyman.png",
    rating: 5,
  },
  {
    name: "ملیکا",
    content:
      "من خیلی از تنوع منو خوشم اومد, پیتزا و برگرها طعم خوبی داشتن و سوخاری هم ترد و خوشمزه بود نوشیدنی‌ها هم کیفیت خوبی داشتن و در مجموع راضی بودم. ",
    image: "melika.png",
    rating: 4,
  },
  {
    name: "محسن",
    content:
      "کیفیت غذاها نسبت به چیزی که انتظار داشتم خیلی خوب بود. برگرها خوش‌طعم و پیتزاها تازه بودن و سوخاری هم خوب و ترد سرو شده بود. در کل منوی کاملی داره.",
    image: "mohsen.png",
    rating: 5,
  },
  {
    name: "امید",
    content:
      "هم طعم غذاها خوب بود هم ظاهرشون اشتهابرانگیز. پیتزا و برگر رو بیشتر دوست داشتم و سوخاری هم خیلی خوشمزه بود. نوشیدنی‌ها هم تنوع خوبی داشتن. ",
    image: "omid.png",
    rating: 3,
  },
  {
    name: "حمید",
    content:
      "غذاها کیفیت خوبی داشتن و حجمشون هم مناسب بود. برگر و سوخاری مخصوصاً خوشمزه بودن و پیتزا هم طعم خوبی داشت. نوشیدنی‌ها هم مکمل خوبی برای غذا بودن",
    image: "hamid.png",
    rating: 4,
  },
  {
    name: "رویا",
    content:
      "در مجموع تجربه خوبی داشتم. غذاها تازه و خوش‌طعم بودن و تنوع منو باعث میشه هر سلیقه‌ای بتونه غذای مورد علاقه‌ش رو پیدا کنه. برگر، پیتزا و سوخاری همگی کیفیت قابل قبولی داشتن",
    image: "roya.png",
    rating: 5,
  },
];
function generateStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += `<span class="star star-filled">★</span>`;
    } else {
      stars += `<span class="star">★</span>`;
    }
  }
  return stars;
}
const result = commentList
  .map(function (comment) {
    return `<figure class="comment-item">
            <img
              src="./images/${comment.image}"
              class="comment-item-image"
              alt="${comment.name}"
            />
            <figcaption class="comment-item-text">
              <h3>${comment.name}</h3>
              <div class="stars">${generateStars(comment.rating)}</div>
              <p>${comment.content}</p>
            </figcaption>
          </figure>`;
  })
  .join("");
const commentItemsDiv = document.querySelector("#comment-items");
commentItemsDiv.innerHTML = result;
const comments = document.querySelectorAll(".comment-item");

const observer = new IntersectionObserver(
  function (items) {
    for (const item of items) {
      if (item.isIntersecting) {
        item.target.classList.add("comment-item-animation");
      } else {
        item.target.classList.remove("comment-item-animation");
      }
    }
  },
  {
    threshold: 0.1,
  },
);

for (const comment of comments) {
  observer.observe(comment);
}
//form

const form = document.querySelector("#form");
function validation(event) {
  if (event.target.name === "name") {
    const farsi = /^[\u0600-\u06FF\s]*$/;

    if (!farsi.test(event.target.value)) {
      event.target.value = "";
      alert("لطفا فارسی تایپ کنید");
    }
  } else if (event.target.name === "phone") {
    const englishNumbers = /^[0-9]*$/;
    if (!englishNumbers.test(event.target.value)) {
      event.target.value = "";
      alert("لطفا فقط اعداد انگلیسی تایپ کنید");
    }
  }
}

form.addEventListener("keyup", validation);

function submit(event) {
  event.preventDefault();

  const inputs = document.querySelectorAll(".input");

  let error = "";
  for (const input of inputs) {
    if (!input.value) {
      error = error + `\n${input.title}\n نباید خالی باشد`;
    }
  }

  if (error) {
    alert(error);
  } else {
    const reservation = {
      name: document.querySelector("#name").value,
      phone: document.querySelector("#phone").value,
      member: document.querySelector("#member").value,
      time: document.querySelector("#time").value,
      date: new Date().toLocaleDateString("fa-IR"),
    };

    const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
    reservations.push(reservation);
    localStorage.setItem("reservations", JSON.stringify(reservations));

    alert("ثبت درخواست");
    form.reset();
    displayReservations();
  }
}

form.addEventListener("submit", submit);

function displayReservations() {
  const reservationsListDiv = document.querySelector("#reservations-list");
  const clearBtn = document.querySelector("#clear-reservations");
  if (!reservationsListDiv) return;

  const reservations = JSON.parse(localStorage.getItem("reservations")) || [];
  const memberText = { 1: "یک نفر", 2: "دو نفر" };

  reservationsListDiv.innerHTML = reservations
    .map(function (r) {
      return `<div class="reservation-item">
        <p><strong>${r.name}</strong> - ${r.phone}</p>
        <p>تعداد: ${memberText[r.member] || r.member} | ساعت: ${r.time} | تاریخ: ${r.date}</p>
      </div>`;
    })
    .join("");

  if (clearBtn) {
    clearBtn.style.display = reservations.length > 0 ? "block" : "none";
  }
}

displayReservations();

const clearBtn = document.querySelector("#clear-reservations");

clearBtn.addEventListener("click", function () {
  const confirmClear = confirm("مطمئنی می‌خوای همه رزروها پاک بشه؟");
  if (confirmClear) {
    localStorage.removeItem("reservations");
    displayReservations();
  }
});

//open/close
// Open/Closed Status
const statusBadge = document.querySelector("#restaurant-status");

function checkRestaurantStatus() {
  const now = new Date();
  const currentHour = now.getHours();

  const openingHour = 13;
  const closingHour = 23;

  if (currentHour >= openingHour && currentHour < closingHour) {
    statusBadge.textContent = "باز است";
    statusBadge.classList.remove("status-closed");
    statusBadge.classList.add("status-open");
  } else {
    statusBadge.textContent = "بسته است";
    statusBadge.classList.remove("status-open");
    statusBadge.classList.add("status-closed");
  }
}

checkRestaurantStatus();
setInterval(checkRestaurantStatus, 60000);
