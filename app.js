// app.js
const IMGBB_API_KEY = "ece1da389337dca9e7cea6edb7c323e3";
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";
const ADMIN_WHATSAPP_NUMBER = "9693782712";

const DEFAULT_SERVICES = [
  {
    id: "srv_resume",
    title: "Resume Maker",
    icon: "fa-file-invoice",
    desc: "Executive ATS-optimized professional corporate CVs and resumes tailored for senior industry roles.",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: true
  },
  {
    id: "srv_biodata",
    title: "BioData Maker",
    icon: "fa-address-card",
    desc: "Sophisticated personal, professional, and matrimonial BioData documents designed with cultural finesse.",
    img: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_wedding",
    title: "Wedding Resume",
    icon: "fa-heart",
    desc: "Luxury aesthetic matrimonial portfolios and royal marriage profiles with ornate styling.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: true
  },
  {
    id: "srv_logo",
    title: "Logo Design",
    icon: "fa-compass-drafting",
    desc: "Iconic vector brand marks, dynamic 3D typography, and complete identity design suites.",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: true
  },
  {
    id: "srv_birthday",
    title: "Birthday Card",
    icon: "fa-cake-candles",
    desc: "Vibrant custom birthday illustrations, personalized greetings, and interactive digital invitation cards.",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_business_card",
    title: "Business Card",
    icon: "fa-id-badge",
    desc: "High-density minimalist, matte, and metallic digital and print-ready business cards.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_invitation",
    title: "Invitation Card",
    icon: "fa-envelope-open-text",
    desc: "Custom RSVP cards for gala events, product launches, anniversaries, and VIP gatherings.",
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_menu",
    title: "Menu Card",
    icon: "fa-utensils",
    desc: "Culinary layouts, cocktail bar menus, and digital QR-linked dining brochures.",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_thumbnail",
    title: "Thumbnail Design",
    icon: "fa-play",
    desc: "High-CTR YouTube and social media thumbnails designed with striking visual contrast.",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: true
  },
  {
    id: "srv_poster",
    title: "Poster Design",
    icon: "fa-bullhorn",
    desc: "Large-scale commercial posters, marketing billboards, and theatrical artistic graphics.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: false
  },
  {
    id: "srv_photo_editing",
    title: "Photo Editing",
    icon: "fa-wand-magic-sparkles",
    desc: "Professional retouching, color grading, background compositing, and HDR image mastering.",
    img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80",
    featured: true,
    spotlight: true
  }
];

function getServices() {
  const saved = localStorage.getItem("aura_services");
  if (!saved) {
    localStorage.setItem("aura_services", JSON.stringify(DEFAULT_SERVICES));
    return DEFAULT_SERVICES;
  }
  return JSON.parse(saved);
}

function saveServices(services) {
  localStorage.setItem("aura_services", JSON.stringify(services));
}

function getSettings() {
  const defaultSettings = {
    maintenance: false,
    maintenanceMsg: "We are currently upgrading our design engines. We will be back online shortly.",
    broadcast: false,
    broadcastMsg: "🔥 Exclusive Offer: 20% discount on all corporate branding and logo packages!",
    pin: "1234",
    totalRequests: 0,
    serialCounter: 100001,
    logs: []
  };
  const saved = localStorage.getItem("aura_settings");
  if (!saved) {
    localStorage.setItem("aura_settings", JSON.stringify(defaultSettings));
    return defaultSettings;
  }
  return JSON.parse(saved);
}

function saveSettings(settings) {
  localStorage.setItem("aura_settings", JSON.stringify(settings));
}

let selectedService = null;
let currentSelectedFile = null;

document.addEventListener("DOMContentLoaded", () => {
  const settings = getSettings();

  const maintScreen = document.getElementById("maintenance-screen");
  if (maintScreen && settings.maintenance) {
    document.getElementById("maintenance-msg").innerText = settings.maintenanceMsg;
    maintScreen.classList.remove("hidden");
  }

  const broadcastBar = document.getElementById("broadcast-bar");
  if (broadcastBar && settings.broadcast) {
    document.getElementById("broadcast-msg").innerText = settings.broadcastMsg;
    broadcastBar.classList.remove("hidden");
  }

  if (document.getElementById("services-grid")) {
    renderClientServices();
  }

  if (document.getElementById("admin-dashboard")) {
    initAdminPanel();
  }
});

function closeBroadcast() {
  const bar = document.getElementById("broadcast-bar");
  if (bar) bar.classList.add("hidden");
}

function renderClientServices() {
  const services = getServices();
  const servicesGrid = document.getElementById("services-grid");
  const spotlightGrid = document.getElementById("spotlight-grid");

  if (!servicesGrid) return;
  servicesGrid.innerHTML = "";
  if (spotlightGrid) spotlightGrid.innerHTML = "";

  services.forEach(srv => {
    if (srv.featured) {
      const card = createServiceCardHTML(srv, false);
      servicesGrid.appendChild(card);
    }

    if (srv.spotlight && spotlightGrid) {
      const spotCard = createServiceCardHTML(srv, true);
      spotlightGrid.appendChild(spotCard);
    }
  });
}

function createServiceCardHTML(srv, isSpotlight) {
  const div = document.createElement("div");
  div.className = "glass-card service-card";
  div.onclick = () => openOrderModal(srv.id);

  div.innerHTML = `
    <div class="service-img-wrapper">
      <img src="${srv.img}" alt="${srv.title}" loading="lazy" />
      <span class="service-tag ${isSpotlight ? 'spotlight-tag' : ''}">${isSpotlight ? 'Spotlight' : 'Active'}</span>
    </div>
    <div class="service-body">
      <div class="service-icon-bubble">
        <i class="fa-solid ${srv.icon}"></i>
      </div>
      <h3>${srv.title}</h3>
      <p>${srv.desc}</p>
      <div class="service-footer">
        <span class="service-btn">Request Service <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </div>
  `;
  return div;
}

function openOrderModal(serviceId) {
  const services = getServices();
  selectedService = services.find(s => s.id === serviceId);
  if (!selectedService) return;

  document.getElementById("modal-service-badge").innerHTML = `<i class="fa-solid ${selectedService.icon}"></i> ${selectedService.title}`;
  document.getElementById("modal-service-title").innerText = `Order ${selectedService.title}`;
  document.getElementById("modal-service-desc").innerText = selectedService.desc;

  removeFile();
  document.getElementById("order-form").reset();
  document.getElementById("upload-status").classList.add("hidden");
  document.getElementById("order-modal").classList.remove("hidden");
}

function closeOrderModal() {
  document.getElementById("order-modal").classList.add("hidden");
  selectedService = null;
}

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  currentSelectedFile = file;

  const reader = new FileReader();
  reader.onload = function(event) {
    document.getElementById("preview-img").src = event.target.result;
    document.getElementById("upload-placeholder").classList.add("hidden");
    document.getElementById("upload-preview").classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}

function removeFile(e) {
  if (e) e.stopPropagation();
  currentSelectedFile = null;
  const fileInput = document.getElementById("asset-file");
  if (fileInput) fileInput.value = "";
  const preview = document.getElementById("upload-preview");
  const placeholder = document.getElementById("upload-placeholder");
  if (preview) preview.classList.add("hidden");
  if (placeholder) placeholder.classList.remove("hidden");
}

async function uploadToImgBB(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${IMGBB_UPLOAD_URL}?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error("ImgBB API upload failure");
  }

  const result = await response.json();
  if (result.success) {
    return result.data.url;
  } else {
    throw new Error("Image upload rejected by remote gateway");
  }
}

async function handleOrderSubmit(e) {
  e.preventDefault();
  if (!selectedService) return;
  if (!currentSelectedFile) {
    alert("Please select a photo or reference asset to proceed.");
    return;
  }

  const nameInput = document.getElementById("user-name").value.trim();
  const whatsappInput = document.getElementById("user-whatsapp").value.trim();
  const submitBtn = document.getElementById("submit-btn");
  const uploadStatus = document.getElementById("upload-status");

  submitBtn.disabled = true;
  uploadStatus.classList.remove("hidden");

  try {
    const uploadedImageUrl = await uploadToImgBB(currentSelectedFile);

    const settings = getSettings();
    const serialNum = `SR-${settings.serialCounter}`;
    settings.serialCounter += 1;
    settings.totalRequests += 1;

    const logEntry = {
      serial: serialNum,
      date: new Date().toLocaleString(),
      name: nameInput,
      whatsapp: whatsappInput,
      service: selectedService.title,
      imageUrl: uploadedImageUrl
    };
    settings.logs.unshift(logEntry);
    saveSettings(settings);

    const message = `Hello Admin\n\nSerial Number: ${serialNum}\n\nName: ${nameInput}\n\nWhatsApp: ${whatsappInput}\n\nService: ${selectedService.title}\n\nPhoto:\n${uploadedImageUrl}\n\nPlease contact me regarding my design request.`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://api.whatsapp.com/send?phone=91${ADMIN_WHATSAPP_NUMBER}&text=${encodedMessage}`;

    window.open(waUrl, "_blank");

    closeOrderModal();
  } catch (err) {
    alert("Asset Upload Failed: " + err.message);
  } finally {
    submitBtn.disabled = false;
    uploadStatus.classList.add("hidden");
  }
}

/* ========================================================
   ADMINISTRATION LOGIC
   ======================================================== */

function initAdminPanel() {
  const isAuth = sessionStorage.getItem("aura_admin_auth");
  if (isAuth === "true") {
    showDashboard();
  } else {
    document.getElementById("pin-screen").classList.remove("hidden");
    document.getElementById("admin-dashboard").classList.add("hidden");
  }
}

function handlePinLogin(e) {
  e.preventDefault();
  const pinEntered = document.getElementById("admin-pin").value.trim();
  const settings = getSettings();

  if (pinEntered === settings.pin) {
    sessionStorage.setItem("aura_admin_auth", "true");
    document.getElementById("pin-error").classList.add("hidden");
    showDashboard();
  } else {
    document.getElementById("pin-error").classList.remove("hidden");
  }
}

function showDashboard() {
  document.getElementById("pin-screen").classList.add("hidden");
  document.getElementById("admin-dashboard").classList.remove("hidden");
  refreshAdminOverview();
  renderAdminServices();
  loadConfigSettings();
}

function handleLogout() {
  sessionStorage.removeItem("aura_admin_auth");
  window.location.reload();
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-pane").forEach(el => el.classList.add("hidden"));
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));

  const targetTab = document.getElementById(`tab-${tabId}`);
  if (targetTab) targetTab.classList.remove("hidden");

  const btn = event.currentTarget;
  if (btn) btn.classList.add("active");

  const titles = {
    'dashboard': 'Executive Overview',
    'services-mgmt': 'Service Offerings Management',
    'system-mgmt': 'System Controls & Broadcast'
  };
  document.getElementById("page-title").innerText = titles[tabId] || "Command Center";
}

function refreshAdminOverview() {
  const settings = getSettings();
  const services = getServices();

  document.getElementById("stat-total-requests").innerText = settings.totalRequests;
  document.getElementById("stat-active-services").innerText = services.length;
  document.getElementById("stat-featured-services").innerText = services.filter(s => s.featured).length;

  const tbody = document.getElementById("logs-table-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (settings.logs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:2rem;">No request logs recorded yet.</td></tr>`;
    return;
  }

  settings.logs.forEach(log => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><span class="mini-badge active">${log.serial}</span></td>
      <td>${log.date}</td>
      <td><strong>${log.name}</strong></td>
      <td>${log.whatsapp}</td>
      <td>${log.service}</td>
      <td><a href="${log.imageUrl}" target="_blank" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-up-right-from-square"></i> Inspect</a></td>
    `;
    tbody.appendChild(tr);
  });
}

function clearRequestLogs() {
  if (confirm("Permanently purge all customer request activity logs?")) {
    const settings = getSettings();
    settings.logs = [];
    saveSettings(settings);
    refreshAdminOverview();
  }
}

function renderAdminServices() {
  const services = getServices();
  const container = document.getElementById("admin-services-list");
  if (!container) return;
  container.innerHTML = "";

  services.forEach(srv => {
    const card = document.createElement("div");
    card.className = "glass-card admin-service-card";
    card.innerHTML = `
      <div class="admin-service-top">
        <img src="${srv.img}" class="admin-service-thumb" alt="${srv.title}" />
        <div class="admin-service-meta">
          <h4>${srv.title}</h4>
          <div class="admin-service-badges">
            <span class="mini-badge ${srv.featured ? 'active' : ''}">${srv.featured ? 'Catalog' : 'Hidden'}</span>
            <span class="mini-badge ${srv.spotlight ? 'active' : ''}">${srv.spotlight ? 'Spotlight' : 'Normal'}</span>
          </div>
        </div>
      </div>
      <p style="font-size:0.8rem;color:var(--text-muted);flex-grow:1;">${srv.desc}</p>
      <div class="admin-service-actions">
        <button class="btn btn-outline btn-sm" onclick="editService('${srv.id}')"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteService('${srv.id}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    container.appendChild(card);
  });
}

function openServiceModal() {
  document.getElementById("service-editor-form").reset();
  document.getElementById("edit-service-id").value = "";
  document.getElementById("service-editor-title").innerText = "Add New Service";
  document.getElementById("service-editor-modal").classList.remove("hidden");
}

function closeServiceModal() {
  document.getElementById("service-editor-modal").classList.add("hidden");
}

function editService(serviceId) {
  const services = getServices();
  const srv = services.find(s => s.id === serviceId);
  if (!srv) return;

  document.getElementById("edit-service-id").value = srv.id;
  document.getElementById("edit-service-title").value = srv.title;
  document.getElementById("edit-service-icon").value = srv.icon;
  document.getElementById("edit-service-desc").value = srv.desc;
  document.getElementById("edit-service-img").value = srv.img;
  document.getElementById("edit-service-featured").checked = srv.featured;
  document.getElementById("edit-service-spotlight").checked = srv.spotlight;

  document.getElementById("service-editor-title").innerText = "Edit Service Configuration";
  document.getElementById("service-editor-modal").classList.remove("hidden");
}

async function handleAdminImgUpload(e) {
  const file = e.target.files[0];
  if (!file) return;

  const status = document.getElementById("admin-upload-status");
  status.classList.remove("hidden");

  try {
    const url = await uploadToImgBB(file);
    document.getElementById("edit-service-img").value = url;
  } catch (err) {
    alert("Image Upload Failed: " + err.message);
  } finally {
    status.classList.add("hidden");
  }
}

function handleSaveService(e) {
  e.preventDefault();
  const services = getServices();
  const id = document.getElementById("edit-service-id").value;

  const servicePayload = {
    id: id || "srv_" + Date.now(),
    title: document.getElementById("edit-service-title").value.trim(),
    icon: document.getElementById("edit-service-icon").value.trim(),
    desc: document.getElementById("edit-service-desc").value.trim(),
    img: document.getElementById("edit-service-img").value.trim(),
    featured: document.getElementById("edit-service-featured").checked,
    spotlight: document.getElementById("edit-service-spotlight").checked
  };

  if (id) {
    const index = services.findIndex(s => s.id === id);
    if (index !== -1) services[index] = servicePayload;
  } else {
    services.push(servicePayload);
  }

  saveServices(services);
  closeServiceModal();
  renderAdminServices();
  refreshAdminOverview();
}

function deleteService(serviceId) {
  if (confirm("Are you sure you want to delete this design discipline?")) {
    let services = getServices();
    services = services.filter(s => s.id !== serviceId);
    saveServices(services);
    renderAdminServices();
    refreshAdminOverview();
  }
}

function loadConfigSettings() {
  const settings = getSettings();
  document.getElementById("maint-toggle").checked = settings.maintenance;
  document.getElementById("maint-msg-input").value = settings.maintenanceMsg;
  document.getElementById("broadcast-toggle").checked = settings.broadcast;
  document.getElementById("broadcast-msg-input").value = settings.broadcastMsg;
}

function toggleMaintenance(checked) {
  const settings = getSettings();
  settings.maintenance = checked;
  saveSettings(settings);
}

function saveMaintenanceMsg() {
  const settings = getSettings();
  settings.maintenanceMsg = document.getElementById("maint-msg-input").value;
  saveSettings(settings);
  alert("Maintenance message updated.");
}

function toggleBroadcast(checked) {
  const settings = getSettings();
  settings.broadcast = checked;
  saveSettings(settings);
}

function saveBroadcastMsg() {
  const settings = getSettings();
  settings.broadcastMsg = document.getElementById("broadcast-msg-input").value;
  saveSettings(settings);
  alert("Broadcast banner text committed.");
}

function updateSecurityPin() {
  const val = document.getElementById("new-pin-input").value.trim();
  if (val.length < 4) {
    alert("PIN code must be at least 4 digits.");
    return;
  }
  const settings = getSettings();
  settings.pin = val;
  saveSettings(settings);
  document.getElementById("new-pin-input").value = "";
  alert("Security Master PIN changed successfully.");
}
