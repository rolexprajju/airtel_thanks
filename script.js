
let profile = {
  name: "Airtel User",
  email: "user@example.com",
  phone: "9876543210",
  language: "English",
  photo: ""
};

function editProfile() {
  document.getElementById("nameInput").value = profile.name;
  document.getElementById("emailInput").value = profile.email;
  document.getElementById("phoneInput").value = profile.phone;
  document.getElementById("languageInput").value = profile.language;

  document.getElementById("editForm").hidden = false;
  document.getElementById("profileDetails").hidden = true;

  showProfilePhoto();
}

function saveProfile() {
  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const phone = document.getElementById("phoneInput").value.trim();

  if (!name || !email || !phone) {
    alert("Please fill in all profile details.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (!/^\+?[0-9\s-]{10,15}$/.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  profile.name = name;
  profile.email = email;
  profile.phone = phone;
  profile.language = document.getElementById("languageInput").value;

  updateProfile();
  cancelEdit();

  alert("Profile updated successfully!");
}

function updateProfile() {
  document.getElementById("displayName").textContent = profile.name;
  document.getElementById("displayEmail").textContent = profile.email;
  document.getElementById("displayPhone").textContent = profile.phone;
  document.getElementById("displayLanguage").textContent = profile.language;
  showProfilePhoto();
}

function cancelEdit() {
  document.getElementById("editForm").hidden = true;
  document.getElementById("profileDetails").hidden = false;
}

function showProfilePhoto() {
  const photo = document.getElementById("profilePhoto");

  if (profile.photo) {
    photo.src = profile.photo;
    photo.style.display = "block";
  } else {
    photo.style.display = "none";
  }
}

document.getElementById("photoInput").addEventListener("change", function() {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    this.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("Please select an image smaller than 2 MB.");
    this.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    profile.photo = event.target.result;
    showProfilePhoto();
  };

  reader.readAsDataURL(file);
});

updateProfile();
