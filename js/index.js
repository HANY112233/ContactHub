// View lightbox
let lightContainer = document.getElementById("lightBoxContainer");

function viewBox() {
  lightContainer.classList.replace("d-none", "d-flex");
}

function closeBox() {
  lightContainer.classList.replace("d-flex", "d-none");
}

// Inputs Of the form
let contactImgInput = document.getElementById("contactImg");
let contactNameInput = document.getElementById("userName");
let contactPhoneInput = document.getElementById("phoneNumber");
let contactEmailInput = document.getElementById("userEmail");
let contactAddressInput = document.getElementById("userAddress");
let contactGroupInput = document.getElementById("userGroup");
let contactNotesInput = document.getElementById("userNotes");
let contactFavInput = document.getElementById("favCheck");
let contactEmergencyInput = document.getElementById("emergCheck");

let saveContactBtn = document.getElementById("saveContactBtn");
let titleChange = document.querySelector(".titleChange");

// Counter Elements
let numTotal = document.querySelector(".numTotal");
let contactsTotal = document.getElementById("contactsTotal");

// Contact list
let contactList = [];

// Load saved data from localStorage
if (localStorage.getItem("productContainer")) {
  contactList = JSON.parse(localStorage.getItem("productContainer"));
}

// Switch to Edit mode
function switchToEditMode() {
  titleChange.textContent = "Edit Contact";
  saveContactBtn.textContent = "Update Contact";
}

// Switch to Add mode
function switchToAddMode() {
  titleChange.textContent = "Add New Contact";
  saveContactBtn.textContent = "Save Contact";
}
// Add contact
function addContact() {
  let namePattern = /^[A-Za-z\s]{2,50}$/;
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let phonePattern = /^(\+2|2)?01[0125][0-9]{8}$/;

  if (!namePattern.test(contactNameInput.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return;
  }

  if (!phonePattern.test(contactPhoneInput.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid Egyptian phone number.",
    });
    return;
  }

  if (!emailPattern.test(contactEmailInput.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address.",
    });
    return;
  }

  let contact = {
    image: "images/avatar-4.jpg",
    name: contactNameInput.value.trim(),
    phone: contactPhoneInput.value.trim(),
    email: contactEmailInput.value.trim(),
    address: contactAddressInput.value.trim(),
    group: contactGroupInput.value,
    Notes: contactNotesInput.value.trim(),
    fav: contactFavInput.checked,
    emergency: contactEmergencyInput.checked,
  };

  contactList.push(contact);
  localStorage.setItem("productContainer", JSON.stringify(contactList));

  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully.",
  });

  displayContact();
  updateCounter();
  updateAsideLists();
  clear();
  closeBox();
  switchToAddMode();
}

// Displat Contact
function displayContact() {
  let cartona = "";

  for (let i = 0; i < contactList.length; i++) {
    cartona += `
      <div class="col-12 col-lg-6">
        <div class="inner">
          <div class="contact-information p-3 bg-white rounded-4">
            <div class="personal-data d-flex align-items-center gap-3">
              <div class="avatar-logo position-relative">
                <img src="images/avatar-4.jpg" alt="avatar" class="w-100" />
                ${
                  contactList[i].fav
                    ? '<i class="fa-solid fa-2xs fa-star star-icon active"></i>'
                    : ""
                }
                ${
                  contactList[i].emergency
                    ? '<i class="fa-solid fa-2xs fa-heart-pulse heart-icon active"></i>'
                    : ""
                }
              </div>
              <div class="data-name">
                <h3>${contactList[i].name}</h3>
                <div class="mob-phone d-flex align-items-center gap-2">
                  <i class="fa-solid fa-xs fa-phone"></i>
                  <span>${contactList[i].phone || ""}</span>
                </div>
              </div>
            </div>
            <div class="email-data mt-2 d-flex align-items-center gap-2">
              <i class="fa-solid fa-envelope fa-xs"></i>
              <span>${contactList[i].email || ""}</span>
            </div>
            <div class="location-data mt-2 d-flex align-items-center gap-2">
              <i class="fa-solid fa-location-dot"></i>
              <span>${contactList[i].address || ""}</span>
            </div>
            <div class="other-info mt-2 d-flex align-items-center gap-3">
              <div class="group"><span>${
                contactList[i].group || "No Group"
              }</span></div>
              ${
                contactList[i].emergency
                  ? '<div class="emergency active"><span>Emergency</span></div>'
                  : ""
              }
            </div>
            <div class="means mt-4 d-flex align-items-center justify-content-between">
              <div class="communication-means d-flex align-items-center gap-3">
            <a href="tel:${contactList[i].phone}" class="phone-btn">
            <i class="fa-solid fa-phone fa-sm"></i>
            </a>
            <a href="mailto:${contactList[i].email}" class="email-btn">
             <i class="fa-solid fa-envelope fa-sm"></i>
             </a>
            </div>
              <div class="edit-means d-flex align-items-center gap-3">
                <button onclick="Favourite(${i})" class="star-btn">
                  <i class="fa-solid fa-star fa-sm ${
                    contactList[i].fav ? "active" : ""
                  }"></i>
                </button>

                <button onclick="Emergency(${i})" class="heart-btn">
                  <i class="fa-solid fa-heart-pulse fa-sm ${
                    contactList[i].emergency ? "active" : ""
                  }"></i>
                </button>

                <button onclick="updateContact(${i})" class="pen-btn editBtn">
                  <i class="fa-solid fa-pen fa-sm"></i>
                </button>

                <button onclick="deleteContact(${i})" class="trash-btn deleteBtn">
                  <i class="fa-solid fa-trash fa-sm"></i>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("myRow").innerHTML =
    cartona ||
    `
    <div class="col-12">
      <div class="inner not-found text-center d-flex flex-column align-items-center justify-content-center gap-1 w-100">
        <i class="fa-solid fa-address-book fa-2xl"></i>
        <p class="m-0 mt-2">No contacts found</p>
        <span>Click "Add Contact" to get started</span>
      </div>
    </div>
  `;
}

//  Favourite
function Favourite(index) {
  contactList[index].fav = !contactList[index].fav;
  localStorage.setItem("productContainer", JSON.stringify(contactList));
  displayContact();
  updateCounter();
  updateAsideLists();
}

//  Emergency
function Emergency(index) {
  contactList[index].emergency = !contactList[index].emergency;
  localStorage.setItem("productContainer", JSON.stringify(contactList));
  displayContact();
  updateCounter();
  updateAsideLists();
}

// Clear form
function clear() {
  contactNameInput.value = "";
  contactPhoneInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.value = "";
  contactNotesInput.value = "";
  contactFavInput.checked = false;
  contactEmergencyInput.checked = false;
}

// Delete contact
function deleteContact(index) {
  let contact = contactList[index];

  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete Ira Hewitt? This action cannot be undone.${contact.name}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    confirmButtonColor: "#e3342f",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("productContainer", JSON.stringify(contactList));
      displayContact();
      updateCounter();
      updateAsideLists();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  });
}

// Update contact
function updateContact(index) {
  let contact = contactList[index];

  switchToEditMode();
  viewBox();

  contactNameInput.value = contact.name;
  contactPhoneInput.value = contact.phone;
  contactEmailInput.value = contact.email;
  contactAddressInput.value = contact.address;
  contactGroupInput.value = contact.group;
  contactNotesInput.value = contact.Notes;
  contactFavInput.checked = contact.fav;
  contactEmergencyInput.checked = contact.emergency;

  saveContactBtn.onclick = function () {
    contactList[index] = {
      image: contact.image,
      name: contactNameInput.value.trim(),
      phone: contactPhoneInput.value.trim(),
      email: contactEmailInput.value.trim(),
      address: contactAddressInput.value.trim(),
      group: contactGroupInput.value,
      Notes: contactNotesInput.value.trim(),
      fav: contactFavInput.checked,
      emergency: contactEmergencyInput.checked,
    };

    localStorage.setItem("productContainer", JSON.stringify(contactList));
    displayContact();
    updateCounter();
    updateAsideLists();
    clear();
    closeBox();
    switchToAddMode();

    Swal.fire({
      icon: "success",
      title: "Updated!",
      text: "Contact updated successfully!",
      showConfirmButton: false,
      timer: 2000,
    });

    saveContactBtn.onclick = addContact;
  };
}
// Update counter
function updateCounter() {
  let total = contactList.length;
  let favorites = 0;
  let emergencies = 0;

  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].fav === true) {
      favorites++;
    }

    if (contactList[i].emergency === true) {
      emergencies++;
    }
  }

  document.querySelector(".numTotal").textContent = total;
  document.getElementById("contactsTotal").textContent = total;
  document.querySelector(".favCount").textContent = favorites;
  document.querySelector(".emergCount").textContent = emergencies;
}
// Aside UpdateList fav&emer
let favAside = document.querySelector(".list-fav + .list-data");
let emerAside = document.querySelector(".list-emer + .list-data");

function updateAsideLists() {
  let favHTML = "";
  let emerHTML = "";

  for (let i = 0; i < contactList.length; i++) {
    // Favourite contacts
    if (contactList[i].fav === true) {
      favHTML += `
    <div class="favo-contact p-1 rounded-3 d-flex align-items-center justify-content-between">
      <div class="inside-card p-2 rounded-3 d-flex align-items-center gap-2">
        <div class="list-avatar">
          <img src="${contactList[i].image}" class="w-100 rounded-3">
        </div>
        <div class="list-content">
          <h2 class="m-0">${contactList[i].name}</h2>
          <span>${contactList[i].phone || ""}</span>
        </div>
      </div>
      <div class="favo-icon">
        <a  href="tel:${contactList[i].phone || ""}">
          <i class="fa-solid fa-phone"></i>
        </a>
      </div>
    </div>
  `;
    }

    // Emergency contacts
    if (contactList[i].emergency === true) {
      emerHTML += `
    <div class="emer-contact p-1 rounded-3 d-flex align-items-center justify-content-between">
      <div class="inside-card p-2 rounded-3 d-flex align-items-center gap-2">
        <div class="list-avatar">
          <img src="${contactList[i].image}" class="w-100 rounded-3">
        </div>
        <div class="list-content">
          <h2 class="m-0">${contactList[i].name}</h2>
          <span>${contactList[i].phone || ""}</span>
        </div>
      </div>
      <div class="emer-icon">
        <a href="tel:${contactList[i].phone || ""}">
          <i class="fa-solid fa-phone "></i>
        </a>
      </div>
    </div>
  `;
    }
  }

  favAside.innerHTML = favHTML || "<p class='text-center'>No favourites</p>";
  emerAside.innerHTML = emerHTML || "<p class='text-center'>No emergencies</p>";
}

// Search
let searchInput = document.getElementById("contactSearch");

searchInput.addEventListener("input", function () {
  let word = searchInput.value.toLowerCase().trim();
  let contain = "";

  for (let i = 0; i < contactList.length; i++) {
    let contact = contactList[i];

    if (
      contact.name.toLowerCase().includes(word) ||
      contact.phone.includes(word) ||
      contact.email.toLowerCase().includes(word)
    ) {
      contain += `
        <div class="col-12 col-lg-6">
          <div class="inner">
            <div class="contact-information p-3 bg-white rounded-4">
              <div class="personal-data d-flex align-items-center gap-3">
                <div class="avatar-logo position-relative">
                  <img src="images/avatar-4.jpg" alt="avatar" class="w-100" />
                  ${
                    contact.fav
                      ? '<i class="fa-solid fa-2xs fa-star star-icon active"></i>'
                      : ""
                  }
                  ${
                    contact.emergency
                      ? '<i class="fa-solid fa-2xs fa-heart-pulse heart-icon active"></i>'
                      : ""
                  }
                </div>
                <div class="data-name">
                  <h3>${contact.name}</h3>
                  <div class="mob-phone d-flex align-items-center gap-2">
                    <i class="fa-solid fa-xs fa-phone"></i>
                    <span>${contact.phone || "No phone"}</span>
                  </div>
                </div>
              </div>

              <div class="email-data mt-2 d-flex align-items-center gap-2">
                <i class="fa-solid fa-envelope fa-xs"></i>
                <span>${contact.email || "No email"}</span>
              </div>

              <div class="location-data mt-2 d-flex align-items-center gap-2">
                <i class="fa-solid fa-location-dot"></i>
                <span>${contact.address || "No address"}</span>
              </div>

              <div class="other-info mt-2 d-flex align-items-center gap-3">
                <div class="group"><span>${
                  contact.group || "No Group"
                }</span></div>
                ${
                  contact.emergency
                    ? '<div class="emergency active"><span>Emergency</span></div>'
                    : ""
                }
              </div>

              <div class="means mt-4 d-flex align-items-center justify-content-between">
                <div class="communication-means d-flex align-items-center gap-3">
                  <button class="phone-btn"><i class="fa-solid fa-phone fa-sm"></i></button>
                  <button class="email-btn"><i class="fa-solid fa-envelope fa-sm"></i></button>
                </div>

                <div class="edit-means d-flex align-items-center gap-3">
                  <button onclick="Favourite(${i})" class="star-btn">
                    <i class="fa-solid fa-star fa-sm ${
                      contact.fav ? "active" : ""
                    }"></i>
                  </button>

                  <button onclick="Emergency(${i})" class="heart-btn">
                    <i class="fa-solid fa-heart-pulse fa-sm ${
                      contact.emergency ? "active" : ""
                    }"></i>
                  </button>

                  <button onclick="updateContact(${i})" class="pen-btn editBtn">
                    <i class="fa-solid fa-pen fa-sm"></i>
                  </button>

                  <button onclick="deleteContact(${i})" class="trash-btn deleteBtn">
                    <i class="fa-solid fa-trash fa-sm"></i>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      `;
    }
  }
  // Show the results
  document.getElementById("myRow").innerHTML = contain;
});

displayContact();
updateCounter();
updateAsideLists();
