function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  if (nav) {
    nav.classList.toggle("show");
  }
}

function getLocation() {
  const locationInput = document.getElementById("location");

  if (!locationInput) return;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        locationInput.value = `Lat: ${position.coords.latitude.toFixed(6)}, Lng: ${position.coords.longitude.toFixed(6)}`;
      },
      function () {
        alert("Unable to retrieve your location. Please enter it manually.");
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
  }
}

const issueForm = document.getElementById("issueForm");
if (issueForm) {
  issueForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const issueType = document.getElementById("issueType").value.trim();
    const severity = document.getElementById("severity").value.trim();
    const fullName = document.getElementById("fullName").value.trim();
    const contactNumber = document.getElementById("contactNumber").value.trim();
    const location = document.getElementById("location").value.trim();
    const description = document.getElementById("description").value.trim();
    const privacyConsent = document.getElementById("privacyConsent").checked;
    const photo = document.getElementById("photoUpload").files[0];

    if (!issueType || !severity || !fullName || !contactNumber || !location || !description || !photo) {
      alert("Please fill all required fields.");
      return;
    }

    if (!privacyConsent) {
      alert("Please accept the privacy consent checkbox.");
      return;
    }

    const complaintId = "#WC" + Math.floor(1000 + Math.random() * 9000);
    alert(`Complaint submitted successfully!\nYour Complaint ID is ${complaintId}`);
    issueForm.reset();

    const previewWrapper = document.getElementById("previewWrapper");
    if (previewWrapper) {
      previewWrapper.innerHTML = "";
    }
  });
}

const photoUpload = document.getElementById("photoUpload");
if (photoUpload) {
  photoUpload.addEventListener("change", function (event) {
    const file = event.target.files[0];
    const previewWrapper = document.getElementById("previewWrapper");

    if (!previewWrapper) return;

    previewWrapper.innerHTML = "";

    if (file) {
      const img = document.createElement("img");
      img.alt = "Uploaded issue preview";

      const reader = new FileReader();
      reader.onload = function (e) {
        img.src = e.target.result;
        previewWrapper.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  });
}

const citizenLoginForm = document.getElementById("citizenLoginForm");
if (citizenLoginForm) {
  citizenLoginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Citizen login successful! Redirecting to complaint reporting page.");
    window.location.href = "report.html";
  });
}

const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Admin login successful! Redirecting to dashboard.");
    window.location.href = "dashboard.html";
  });
}

const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const complaintId = document.getElementById("complaintId").value.trim();
    const rating = document.getElementById("rating").value.trim();
    const feedbackMessage = document.getElementById("feedbackMessage").value.trim();

    if (!complaintId || !rating || !feedbackMessage) {
      alert("Please complete all feedback fields.");
      return;
    }

    alert("Thank you for your feedback!");
    feedbackForm.reset();
  });
}

const searchComplaint = document.getElementById("searchComplaint");
if (searchComplaint) {
  searchComplaint.addEventListener("keyup", function () {
    const filter = searchComplaint.value.toLowerCase();
    const rows = document.querySelectorAll("#complaintTable tbody tr");

    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(filter) ? "" : "none";
    });
  });
}