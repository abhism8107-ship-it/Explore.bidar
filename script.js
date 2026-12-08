
(function () {
  // =====================================
  // EXPLORE BIDAR - COMPLETE JAVASCRIPT
  // =====================================

  // 1. DESTINATIONS

  const destinations = [
    {
      name: "Bidar Fort",
      taluk: "Bidar",
      category: "Historical",
      description: "A magnificent historic fort known for its architecture and heritage."
    },
    {
      name: "Rangin Mahal",
      taluk: "Bidar",
      category: "Historical",
      description: "A beautiful palace famous for its decorative artwork."
    },
    {
      name: "Solah Khamba Mosque",
      taluk: "Bidar",
      category: "Religious",
      description: "A historic mosque with impressive architectural features."
    },
    {
      name: "Mahmud Gawan Madrasa",
      taluk: "Bidar",
      category: "Historical",
      description: "An important educational monument from the Bahmani period."
    },
    {
      name: "Bahmani Tombs",
      taluk: "Bidar",
      category: "Historical",
      description: "Historic royal tombs showcasing Bahmani architecture."
    },
    {
      name: "Barid Shahi Tombs",
      taluk: "Bidar",
      category: "Historical",
      description: "A group of historic tombs with distinctive architecture."
    },
    {
      name: "Narasimha Jhira",
      taluk: "Bidar",
      category: "Religious",
      description: "A famous cave temple dedicated to Lord Narasimha."
    },
    {
      name: "Nanak Jhira Sahib",
      taluk: "Bidar",
      category: "Religious",
      description: "A well-known Sikh pilgrimage destination."
    },
    {
      name: "Papnash Shiva Temple",
      taluk: "Bidar",
      category: "Religious",
      description: "An important temple dedicated to Lord Shiva."
    },
    {
      name: "Chaubara",
      taluk: "Bidar",
      category: "Historical",
      description: "A historic clock tower and landmark of Bidar."
    },
    {
      name: "Basavakalyan Fort",
      taluk: "Basavakalyan",
      category: "Historical",
      description: "A historic fort associated with the Kalyana region."
    },
    {
      name: "Anubhava Mantapa",
      taluk: "Basavakalyan",
      category: "Cultural",
      description: "A place associated with the teachings of Basavanna."
    },
    {
      name: "Manik Prabhu Temple",
      taluk: "Humnabad",
      category: "Religious",
      description: "A spiritual destination in the Humnabad region."
    }
  ];

  // 2. HTML ELEMENTS

  const destinationList =
    document.getElementById("destinationList");

  const galleryList =
    document.getElementById("galleryList");

  const hotelList =
    document.getElementById("hotelList");

  const packageList =
    document.getElementById("packageList");

  // 3. GOOGLE MAPS LINKS

  function mapLink(place) {
    return "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(place + ", Bidar, Karnataka, India");
  }

  function directionsLink(place) {
    return "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(place + ", Bidar, Karnataka, India");
  }

  // 4. GALLERY PHOTOS

  const galleryItems = [
    {
      name: "Bidar Fort",
      taluk: "Bidar",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fateh_Darwaza_in_Bidar_01.jpg"
    },
    {
      name: "Rangin Mahal",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2021/12/2021122917-scaled.jpg"
    },
    {
      name: "Solah Khamba Mosque",
      taluk: "Bidar",
      image: "https://dsource.in/sites/default/files/resource/bidar-fort-karnataka/solah-khamba-mosque/minigallery/21536/1.jpg"
    },
    {
      name: "Mahmud Gawan Madrasa",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2021/12/2021122945-scaled.jpg"
    },
    {
      name: "Bahmani Tombs",
      taluk: "Bidar",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tomb_of_ali_barid_shah.jpg"
    },
    {
      name: "Barid Shahi Tombs",
      taluk: "Bidar",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Takht-i-Kirmani%2C_Bidar.jpg"
    },
    {
      name: "Chaubara",
      taluk: "Bidar",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chaubara%2C_Bidar.png"
    },
    {
      name: "Chaukhandi of Hazrat Khalil Ullah",
      taluk: "Bidar",
      image: "https://www.holidify.com/images/cmsuploads/compressed/3748_20200615152943.jpg"
    },
    {
      name: "Papnash Shiva Temple",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2018/08/2018081675.png"
    },
    {
      name: "Nanak Jhira Sahib",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2018/08/2018081640-1024x300.png"
    },
    {
      name: "Narasimha Jharni",
      taluk: "Bidar",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Narasimha_Jharni_temple_Entry.jpg"
    },
    {
      name: "Deva Deva Vana",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2022/04/2022040189.jpg"
    },
    {
      name: "Karanja Dam",
      taluk: "Bidar",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2022/01/2022010585-scaled.jpg"
    },
    {
      name: "Anubhava Mantapa",
      taluk: "Basavakalyan",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2022/04/2022040113-1.jpg"
    },
    {
      name: "Basavakalyan Fort",
      taluk: "Basavakalyan",
      image: "https://www.thehistoryhub.com/wp-content/uploads/2014/05/Basavakalyana-Fort-Images.jpg"
    },
    {
      name: "Mailar Mallanna Temple",
      taluk: "Bhalki region",
      image: "https://cdn.s3waas.gov.in/s32ca65f58e35d9ad45bf7f3ae5cfd08f1/uploads/2021/12/2021120169-scaled.jpg"
    },
    {
      name: "Veerabhadreshwara Temple",
      taluk: "Humnabad",
      image: "https://hblimg.mmtcdn.com/content/hubble/img/bidar/mmt/activities/t_trp/m_activities_bidar_sri_veerabhadreshwara_temple_l_428_640.jpg"
    },
    {
      name: "Manik Prabhu Temple",
      taluk: "Humnabad",
      image: "https://i.pinimg.com/736x/33/8b/3e/338b3e8fd5fa53cf8769117b5c834206.jpg"
    },
    {
      name: "Kalyana Chalukya Temple",
      taluk: "Jalasangvi",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/88/11th_12th_century_Iswara_temple%2C_Kamaleshwara_Kalleswara_Kamlishvara%2C_Jalasangvi_Karnataka_India_-_1.jpg"
    },
    {
      name: "Chidambara Ashram (Gumpa)",
      taluk: "Bidar",
      image: ""
    }
  ];

  // 5. DESTINATION FILTERS

  let searchInput = document.getElementById("searchInput");
  let talukFilter = document.getElementById("talukFilter");
  let categoryFilter = document.getElementById("categoryFilter");

  if (destinationList) {

    const filterBox = document.createElement("div");
    filterBox.className = "filters";

    if (!searchInput) {
      searchInput = document.createElement("input");
      searchInput.id = "searchInput";
      searchInput.type = "search";
      searchInput.placeholder = "Search destinations...";
      filterBox.appendChild(searchInput);
    filterBox.appendChild(searchInput);

const searchBtn = document.createElement("button");
searchBtn.textContent = "Search";
searchBtn.type = "button";

searchBtn.addEventListener("click", function() {
  displayDestinations();
});

filterBox.appendChild(searchBtn);
  searchBtn.addEventListener("click", function() {
  const search = searchInput.value.toLowerCase().trim();

  const filtered = destinations.filter(function(place) {
    return (
      place.name.toLowerCase().includes(search) ||
      place.description.toLowerCase().includes(search) ||
      place.taluk.toLowerCase().includes(search) ||
      place.category.toLowerCase().includes(search)
    );
  });

  destinationList.innerHTML = "";

  if (filtered.length === 0) {
    destinationList.innerHTML = "<p>No destinations found.</p>";
    return;
  }

  filtered.forEach(function(place) {
    const card = document.createElement("div");
    card.className = "place-card";

    card.innerHTML = `
      <h3>${place.name}</h3>
      <p>${place.description}</p>
      <p>Taluk: ${place.taluk}</p>
      <p>Category: ${place.category}</p>
      <button class="details-btn" data-place="${place.name}">
        View Details
      </button>
    `;

    destinationList.appendChild(card);
  });
});    
    }

    if (!talukFilter) {
      talukFilter = document.createElement("select");
      talukFilter.id = "talukFilter";
      talukFilter.innerHTML = `
        <option value="All">All Taluks</option>
        <option value="Bidar">Bidar</option>
        <option value="Basavakalyan">Basavakalyan</option>
        <option value="Bhalki">Bhalki</option>
        <option value="Humnabad">Humnabad</option>
        <option value="Aurad">Aurad</option>
        <option value="Kamalnagar">Kamalnagar</option>
      `;
      filterBox.appendChild(talukFilter);
    }

    if (!categoryFilter) {
      categoryFilter = document.createElement("select");
      categoryFilter.id = "categoryFilter";
      categoryFilter.innerHTML = `
        <option value="All">All Categories</option>
        <option value="Historical">Historical</option>
        <option value="Religious">Religious</option>
        <option value="Cultural">Cultural</option>
      `;
      filterBox.appendChild(categoryFilter);
    }

    if (filterBox.children.length > 0) {
      destinationList.parentNode.insertBefore(
        filterBox,
        destinationList
      );
    }

    // 6. DISPLAY DESTINATIONS

    function displayDestinations() {

      const search = (searchInput.value || "").toLowerCase().trim();
      const taluk = talukFilter.value;
      const category = categoryFilter.value;

      const filtered = destinations.filter(function(place) {

        const matchesSearch =
          place.name.toLowerCase().includes(search) ||
          place.description.toLowerCase().includes(search) ||
          place.taluk.toLowerCase().includes(search) ||
          place.category.toLowerCase().includes(search);

        const matchesTaluk =
          taluk === "All" ||
          place.taluk.toLowerCase() === taluk.toLowerCase();

        const matchesCategory =
          category === "All" ||
          place.category === category;

        return matchesSearch && matchesTaluk && matchesCategory;
      });

      destinationList.innerHTML = "";

      if (filtered.length === 0) {
        destinationList.innerHTML =
          "<p>No destinations found. Try another search.</p>";
        return;
      }

      filtered.forEach(function(place) {

        const card = document.createElement("div");
        card.className = "place-card";

        card.innerHTML = `
          <h3>${place.name}</h3>
          <p>${place.description}</p>
          <p><strong>Taluk:</strong> ${place.taluk}</p>
          <p><strong>Category:</strong> ${place.category}</p>
          <button class="details-btn" data-place="${place.name}">
            View Details
          </button>
        `;

        destinationList.appendChild(card);
      });
    }

    searchInput.addEventListener("input", displayDestinations);
    talukFilter.addEventListener("change", displayDestinations);
    categoryFilter.addEventListener("change", displayDestinations);

    displayDestinations();
  }
  
  

  // 7. DESTINATION DETAILS POPUP

  const detailsModal = document.createElement("div");
  detailsModal.id = "detailsModal";

  detailsModal.style.cssText = `
    display:none;
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.75);
    z-index:9999;
    justify-content:center;
    align-items:center;
    padding:15px;
    overflow-y:auto;
  `;

  detailsModal.innerHTML = `
    <div style="
      background:white;
      padding:25px;
      border-radius:12px;
      max-width:450px;
      width:100%;
      color:#26332d;
      max-height:90vh;
      overflow-y:auto;
    ">
      <button id="closeDetails"
        style="float:right;padding:8px;">
        ✕
      </button>

      <div id="detailsContent"></div>
    </div>
  `;

  document.body.appendChild(detailsModal);

  document.getElementById("closeDetails").onclick =
    function() {
      detailsModal.style.display = "none";
    };

  detailsModal.addEventListener("click", function(event) {
    if (event.target === detailsModal) {
      detailsModal.style.display = "none";
    }
  });

  if (destinationList) {

    destinationList.addEventListener("click", function(event) {

      const button = event.target.closest("[data-place]");

      if (!button) return;

      const place = destinations.find(function(item) {
        return item.name === button.dataset.place;
      });

      if (!place) return;

      const galleryPhoto = galleryItems.find(function(item) {
        return item.name === place.name;
      });

      document.getElementById("detailsContent").innerHTML = `
        ${
          galleryPhoto && galleryPhoto.image
            ? `<img src="${galleryPhoto.image}"
                alt="${place.name}"
                style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin-bottom:15px;"
                onerror="this.style.display='none'">`
            : ""
        }

        <h2>${place.name}</h2>
        <p>${place.description}</p>
        <p><strong>Taluk:</strong> ${place.taluk}</p>
        <p><strong>Category:</strong> ${place.category}</p>

        <a href="${directionsLink(place.name)}"
           target="_blank"
           rel="noopener noreferrer">
          Open Google Maps Directions
        </a>
      `;

      detailsModal.style.display = "flex";
    });
  }

  // 8. DISPLAY GALLERY

  if (galleryList) {

    galleryList.innerHTML = "";

    galleryItems.forEach(function(place) {

      const card = document.createElement("div");
      card.className = "place-card gallery-card";

      const photoSearch =
        "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=" +
        encodeURIComponent(place.name + " Bidar Karnataka");

      card.innerHTML = `
        ${
          place.image
            ? `<img src="${place.image}"
                alt="${place.name}"
                loading="lazy"
                onerror="this.style.display='none'">`
            : `<div class="photo-placeholder">📷</div>`
        }

        <div class="gallery-info">
          <h3>${place.name}</h3>
          <p>Area: ${place.taluk}</p>

          <a href="${photoSearch}"
             target="_blank"
             rel="noopener noreferrer">
            View Photos
          </a>
        </div>
      `;

      galleryList.appendChild(card);
    });
  }

  // 9. HOTEL LIST

  const hotels = [
    { name: "Hotels in Bidar", area: "Bidar" },
    { name: "Hotels in Basavakalyan", area: "Basavakalyan" },
    { name: "Hotels in Bhalki", area: "Bhalki" },
    { name: "Hotels in Humnabad", area: "Humnabad" },
    { name: "Hotels in Aurad", area: "Aurad" }
  ];

  if (hotelList) {

    hotelList.innerHTML = "";

    hotels.forEach(function(hotel) {

      const card = document.createElement("div");
      card.className = "place-card";

      card.innerHTML = `
        <h3>${hotel.name}</h3>
        <p>Find accommodation in ${hotel.area}.</p>
        <p>Contact hotels for room rates.</p>

        <a href="${mapLink("Hotels in " + hotel.area)}"
           target="_blank"
           rel="noopener noreferrer">
          Find Hotels
        </a>
      `;

      hotelList.appendChild(card);
    });
  }

  // 10. TOUR PACKAGES

  const packages = [
    {
      name: "Bidar Heritage Tour",
      duration: "1 Day",
      places: "Bidar Fort, Rangin Mahal, Chaubara"
    },
    {
      name: "Bidar Spiritual Tour",
      duration: "1 Day",
      places: "Nanak Jhira Sahib, Narasimha Jhira, Papnash Temple"
    },
    {
      name: "Basavakalyan Heritage Tour",
      duration: "1 Day",
      places: "Basavakalyan Fort, Anubhava Mantapa"
    },
    {
      name: "Bidar Complete Tour",
      duration: "2 Days",
      places: "Bidar Fort, Bahmani Tombs, Nanak Jhira Sahib, Basavakalyan"
    }
  ];

  if (packageList) {

    packageList.innerHTML = "";

    packages.forEach(function(item) {

      const card = document.createElement("div");
      card.className = "place-card";

      card.innerHTML = `
        <h3>${item.name}</h3>
        <p><strong>Duration:</strong> ${item.duration}</p>
        <p><strong>Places:</strong> ${item.places}</p>
        <p>Contact for price</p>

        <button class="package-enquiry"
          data-package="${item.name}">
          Enquire Now
        </button>
      `;

      packageList.appendChild(card);
    });

    packageList.addEventListener("click", function(event) {

      const button = event.target.closest("[data-package]");

      if (!button) return;

      const selected = packages.find(function(item) {
        return item.name === button.dataset.package;
      });

      if (selected) {

        const bookingPlace =
          document.getElementById("bookingPlace");

        if (bookingPlace) {
          bookingPlace.value = selected.name;
        }

        document.getElementById("booking")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // 11. DEMO SIGNUP AND LOGIN

  let demoAccount = null;

  const signupBtn =
    document.getElementById("signupBtn");

  const loginBtn =
    document.getElementById("loginBtn");

  const accountMessage =
    document.getElementById("accountMessage");

  if (signupBtn && loginBtn && accountMessage) {

    signupBtn.addEventListener("click", function() {

      const name =
        document.getElementById("userName")?.value.trim();

      const email =
        document.getElementById("userEmail")?.value.trim();

      const password =
        document.getElementById("userPassword")?.value;

      if (!name || !email || !password) {
        accountMessage.textContent =
          "Please fill in all fields.";
        return;
      }

      demoAccount = {
        name: name,
        email: email,
        password: password
      };

      accountMessage.textContent =
        "Demo account created! Now you can login.";
    });

    loginBtn.addEventListener("click", function() {

      const email =
        document.getElementById("userEmail")?.value.trim();

      const password =
        document.getElementById("userPassword")?.value;

      if (
        demoAccount &&
        email === demoAccount.email &&
        password === demoAccount.password
      ) {

        accountMessage.textContent =
          "Welcome, " + demoAccount.name + "!";

        const dashboardName =
          document.getElementById("dashboardName");

        const dashboardEmail =
          document.getElementById("dashboardEmail");

        const dashboardStatus =
          document.getElementById("dashboardStatus");

        if (dashboardName) {
          dashboardName.textContent =
            "Welcome, " + demoAccount.name;
        }

        if (dashboardEmail) {
          dashboardEmail.textContent = demoAccount.email;
        }

        if (dashboardStatus) {
          dashboardStatus.textContent = "Status: Logged in";
        }

      } else {

        accountMessage.textContent =
          "Please sign up first or check your details.";
      }
    });
  }

  // 12. DASHBOARD LOGOUT

  const logoutBtn =
    document.getElementById("logoutBtn");

  if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

      const dashboardName =
        document.getElementById("dashboardName");

      const dashboardEmail =
        document.getElementById("dashboardEmail");

      const dashboardStatus =
        document.getElementById("dashboardStatus");

      if (dashboardName) {
        dashboardName.textContent = "Welcome!";
      }

      if (dashboardEmail) {
        dashboardEmail.textContent = "Please login first.";
      }

      if (dashboardStatus) {
        dashboardStatus.textContent = "Status: Guest";
      }

      demoAccount = null;
    });
  }

  // 13. BOOKING ENQUIRY

  const bookingBtn =
    document.getElementById("bookingBtn");

  if (bookingBtn) {

    bookingBtn.addEventListener("click", function() {

      const name =
        document.getElementById("bookingName")?.value.trim();

      const phone =
        document.getElementById("bookingPhone")?.value.trim();

      const place =
        document.getElementById("bookingPlace")?.value;

      const date =
        document.getElementById("bookingDate")?.value;

      const result =
        document.getElementById("bookingResult");

      if (!result) return;

      if (!name || !phone || !place || !date) {
        result.textContent =
          "Please fill in all required fields.";
        return;
      }

      result.textContent =
        "Thank you, " + name +
        "! Demo enquiry recorded. No actual booking was made.";
    });
  }

  // 14. CONTACT FORM

  const sendContact =
    document.getElementById("sendContact");

  if (sendContact) {

    sendContact.addEventListener("click", function() {

      const name =
        document.getElementById("contactName")?.value.trim();

      const email =
        document.getElementById("contactEmail")?.value.trim();

      const message =
       document.getElementById("contactMessage")?.value.trim();

      const result =
        document.getElementById("contactResult");

      if (!result) return;

      if (!name || !email || !message) {
        result.textContent = "Please fill in all fields.";
        return;
      }

      result.textContent =
        "Thank you, " + name +
        "! Your demo message is ready. It has not been sent.";
    });
  }

  // 15. MOBILE MENU
  const menuToggle =
    document.getElementById("menuToggle");

  const navLinks =
    document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {
      navLinks.classList.toggle("show");
    });

    navLinks.addEventListener("click", function(event) {

      if (event.target.closest("a")) {
        navLinks.classList.remove("show");
      }
    });
  }

  // 16. BACK TO TOP
  const backToTop =
    document.getElementById("backToTop");

  if (backToTop) {

    backToTop.addEventListener("click", function() {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  console.log("Explore Bidar website loaded successfully!");
})();