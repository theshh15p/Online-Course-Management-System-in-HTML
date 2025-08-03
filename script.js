// Signup form validation
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("fullname").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!name || !email || !password || !confirmPassword) {
        alert("All fields are required!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      // Save user data (for now, in localStorage)
      const user = { name, email, password };
      localStorage.setItem("ocms_user", JSON.stringify(user));

      alert("Signup successful! Please login.");
      window.location.href = "login.html";
    });
  }
});

// Login form validation
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      const storedUser = JSON.parse(localStorage.getItem("ocms_user"));

      if (!storedUser) {
        alert("No account found. Please sign up first.");
        return;
      }

      if (email === storedUser.email && password === storedUser.password) {
        alert("Login successful!");
        window.location.href = "homepage.html";
      } else {
        alert("Invalid email or password.");
      }
    });
  }
});
// Display welcome message on homepage
document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("homepage.html")) {
    const welcomeMsg = document.getElementById("welcome-message");
    const user = JSON.parse(localStorage.getItem("ocms_user"));
    if (user && user.name) {
      welcomeMsg.textContent = `Welcome, ${user.name}!`;
    } else {
      welcomeMsg.textContent = `Welcome, Guest!`;
    }

    // Logout link clears user data and redirects to login
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("ocms_user");
      alert("You have been logged out.");
      window.location.href = "login.html";
    });
  }
});

  
  // Dashboard background styling
  const dashboard = document.querySelector(".dashboard");
  if (dashboard) {
    dashboard.style.backgroundImage = 'url("images/bg.jpg.jpg")';
    dashboard.style.backgroundSize = "cover";
    dashboard.style.backgroundPosition = "center";
    dashboard.style.backgroundRepeat = "no-repeat";
    dashboard.style.backdropFilter = "blur(4px)";
    dashboard.style.backgroundColor = "rgba(255,255,255,0.85)";
  }

  // Handle Add Course Form (addcourse.html)
  const form = document.getElementById("addCourseForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const title = document.getElementById("title").value;
      const description = document.getElementById("description").value;
      const duration = document.getElementById("duration").value;
      const instructor = document.getElementById("instructor").value;

  
    });
  }

    

  // ✅ For viewcourses.html
  const viewcourseList = document.getElementById("courseList");
  if (viewcourseList) {
    courses.forEach(course => {
      const div = document.createElement("div");
      div.className = "course-card";
      div.innerHTML = `
        <h3>${course.title}</h3>
        <p><strong>Description:</strong> ${course.description}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p><strong>Category:</strong> ${course.category}</p>
        <p><strong>Level:</strong> ${course.level}</p>
        <p><strong>Status:</strong> ${course.status}</p>
        <p><strong>Start Date:</strong> ${course.startDate}</p>
      `;
      courseList.appendChild(div);
    });
  }
  const viewCourseList = document.getElementById("courseList");
if (viewCourseList) {
  courses.forEach(course => {
    const div = document.createElement("div");
    div.className = "course-card";
    div.innerHTML = `
      <h3>${course.title}</h3>
      <p><strong>Instructor:</strong> ${course.instructor}</p>
      <p><strong>Category:</strong> ${course.category}</p>
      <p><strong>Level:</strong> ${course.level}</p>
      <p><strong>Status:</strong> ${course.status}</p>
      <p><strong>Start Date:</strong> ${course.startDate}</p>
      <p><strong>Description:</strong> ${course.description}</p>
    `;
    viewCourseList.appendChild(div);
  });
}


  // ✅ For homepage.html
  const featuredContainer = document.getElementById("featuredCourses");
  if (featuredContainer) {
    const featured = courses.slice(0, 2); // Show only 2
    featured.forEach(course => {
      const card = document.createElement("div");
      card.className = "featured-card";
      card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <small><strong>Instructor:</strong> ${course.instructor}</small>
      `;
      featuredContainer.appendChild(card);
    });
  }


  // ✅ For enrollment.html
  const enrollmentList = document.getElementById("enrollmentList");
  if (enrollmentList) {
    courses.forEach(course => {
      const card = document.createElement("div");
      card.className = "course-card";
      card.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <button class="enroll-btn">Enroll</button>
      `;
      enrollmentList.appendChild(card);
    });

    enrollmentList.addEventListener("click", (e) => {
      if (e.target.classList.contains("enroll-btn")) {
        const courseName = e.target.parentElement.querySelector("h3").textContent;
        alert(`You have successfully enrolled in "${courseName}"!`);
      }
    });
  }
  

// Course data
const courses = [
  {
    title: "Introduction to Web Development",
    description: "Learn the basics of HTML, CSS, and JavaScript.",
    duration: "6 weeks",
    instructor: "Jane Doe",
    category: "Web Development",
    level: "Beginner",
    status: "Open",
    startDate: "2025-08-01"
  },
  {
    title: "Data Structures & Algorithms",
    description: "Master core data structures and problem-solving.",
    duration: "8 weeks",
    instructor: "Dr. Alan Turing",
    category: "Computer Science",
    level: "Intermediate",
    status: "Closed",
    startDate: "2025-07-15"
  },
  {
    title: "React.js for Beginners",
    description: "Build dynamic UIs using React.js.",
    duration: "5 weeks",
    instructor: "Chris Johnson",
    category: "Frontend",
    level: "Beginner",
    status: "Open",
    startDate: "2025-08-10"
  }
];

// On DOM load
document.addEventListener("DOMContentLoaded", () => {
  const viewContainer = document.getElementById("viewCoursesContainer");
  const enrollmentList = document.getElementById("enrollmentList");
  const enrolledDiv = document.getElementById("enrolledCourses");

  // Display all courses (viewCourses.html)
  if (viewContainer) {
    courses.forEach(course => {
      const card = document.createElement("div");
      card.classList.add("course-card");
      card.innerHTML = `
        <h3>${course.title}</h3>
        <p><strong>Description:</strong> ${course.description}</p>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p><strong>Duration:</strong> ${course.duration}</p>
        <p><strong>Category:</strong> ${course.category}</p>
        <p><strong>Level:</strong> ${course.level}</p>
        <p><strong>Status:</strong> ${course.status}</p>
        <p><strong>Start Date:</strong> ${course.startDate}</p>
      `;
      viewContainer.appendChild(card);
    });
  }

  // Show courses with Enroll buttons (enrollment.html)
  if (enrollmentList) {
    courses.forEach(course => {
      const div = document.createElement("div");
      div.className = "course-card";
      div.innerHTML = `
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <p>${course.description}</p>
        <p><strong>Start Date:</strong> ${course.startDate}</p>
        <button class="enroll-btn">Enroll</button>
      `;
      enrollmentList.appendChild(div);
    });

    enrollmentList.addEventListener("click", (e) => {
      if (e.target.classList.contains("enroll-btn")) {
        const courseName = e.target.parentElement.querySelector("h3").textContent;
        const course = courses.find(c => c.title === courseName);
        let enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

        if (!enrolledCourses.some(c => c.title === courseName)) {
          enrolledCourses.push(course);
          localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
          alert(`You have successfully enrolled in "${courseName}"!`);
        } else {
          alert(`You are already enrolled in "${courseName}".`);
        }
      }
    });
  }

  // Display enrolled courses (enrolled.html)
  if (enrolledDiv) {
    const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || [];

    if (enrolledCourses.length === 0) {
      enrolledDiv.innerHTML = "<p>You haven’t enrolled in any courses yet.</p>";
    } else {
      enrolledCourses.forEach(course => {
        const div = document.createElement("div");
        div.className = "course-card";
        div.innerHTML = `
          <h3>${course.title}</h3>
          <p><strong>Instructor:</strong> ${course.instructor}</p>
          <p>${course.description}</p>
          <p><strong>Start Date:</strong> ${course.startDate}</p>
          <p><strong>Duration:</strong> ${course.duration}</p>
        `;
        enrolledDiv.appendChild(div);
      });
    }
  }
});


// Back button support
function goBack() {
  window.history.back();
}

const paymentMethodSelect = document.getElementById("paymentMethod");
const paymentDetailsDiv = document.getElementById("paymentDetails");

paymentMethodSelect?.addEventListener("change", () => {
  const method = paymentMethodSelect.value;
  let html = "";

  if (method === "credit" || method === "debit") {
    html = `
      <label for="cardNumber">Card Number:</label>
      <input type="text" id="cardNumber" required pattern="\\d{16}" placeholder="Enter 16-digit card number">

      <label for="expiry">Expiry Date:</label>
      <input type="month" id="expiry" required>

      <label for="cvv">CVV:</label>
      <input type="text" id="cvv" required pattern="\\d{3}" placeholder="3-digit CVV">
    `;
  } else if (method === "upi") {
    html = `
      <label for="upiId">UPI ID:</label>
      <input type="text" id="upiId" required placeholder="example@bank">
    `;
  }

  paymentDetailsDiv.innerHTML = html;
});

document.getElementById("paymentForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Payment confirmed. You are enrolled!");
  // Optionally save payment info in localStorage or show on screen
});
