
// =====================================
// DASHFLOW - SAAS DASHBOARD APPLICATION
// =====================================

// Sample dashboard data

let users = [
  { name: "Olivia Martin", email: "olivia@email.com", role: "Admin", status: "Active" },
  { name: "James Wilson", email: "james@email.com", role: "Editor", status: "Active" },
  { name: "Sophia Brown", email: "sophia@email.com", role: "Viewer", status: "Pending" },
  { name: "Noah Davis", email: "noah@email.com", role: "Editor", status: "Active" },
  { name: "Emma Johnson", email: "emma@email.com", role: "Viewer", status: "Pending" }
];

let projects = JSON.parse(localStorage.getItem("dashflowProjects")) || [
  { name: "Website Redesign", owner: "Olivia Martin", progress: 75 },
  { name: "Mobile Application", owner: "James Wilson", progress: 45 },
  { name: "Marketing Campaign", owner: "Sophia Brown", progress: 90 }
];

let settings = JSON.parse(localStorage.getItem("dashflowSettings")) || {
  notifications: true,
  weeklyReport: false,
  publicProfile: true
};

const content = document.getElementById("content");
const pageTitle = document.getElementById("pageTitle");

const pageNames = {
  overview: "Overview",
  analytics: "Analytics",
  users: "Users",
  projects: "Projects",
  settings: "Settings"
};

// =====================================
// NAVIGATION
// =====================================

function navigate(page) {
  pageTitle.textContent = pageNames[page] || "Overview";

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const pages = {
    overview: showOverview,
    analytics: showAnalytics,
    users: showUsers,
    projects: showProjects,
    settings: showSettings
  };

  (pages[page] || showOverview)();

  document.getElementById("sidebar").classList.remove("open");
}

// Navigation button events

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.page);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// =====================================
// REUSABLE COMPONENTS
// =====================================

function statCard(label, value, change, icon, positive = true) {
  return `
    <div class="card">
      <p class="stat-label">${icon} ${label}</p>
      <div class="stat-value">${value}</div>
      <span class="${positive ? "positive" : "negative"}">
        ${positive ? "↗" : "↘"} ${change}
      </span>
    </div>
  `;
}

function chartBars(values, labels) {
  return `
    <div class="chart">
      ${values.map((value, index) => `
        <div class="bar-group">
          <div class="bar" style="height:${value}%"></div>
          <span class="bar-label">${labels[index]}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function statusBadge(status) {
  const className = status.toLowerCase();
  return `<span class="status ${className}">${status}</span>`;
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// =====================================
// SCREEN 1: OVERVIEW
// =====================================

function showOverview() {
  content.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Dashboard Overview</h1>
        <p class="muted">Here is what's happening with your business today.</p>
      </div>

      <button class="btn primary" onclick="showToast('Report downloaded (demo)')">
        ↓ Download Report
      </button>
    </div>

    <div class="stats-grid">
      ${statCard("Total Revenue", "₹84,250", "+12.5% this month", "💰")}
      ${statCard("Total Users", "2,450", "+8.2% this month", "👥")}
      ${statCard("Active Projects", "18", "+4 new projects", "📁")}
      ${statCard("Conversion Rate", "6.8%", "-1.2% this month", "📈", false)}
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-heading">
          <h3>Revenue Overview</h3>
          <select id="overviewPeriod">
            <option>Last 7 months</option>
            <option>Last 6 months</option>
          </select>
        </div>

        ${chartBars(
          [45, 65, 50, 85, 60, 95, 75],
          ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
        )}
      </div>

      <div class="card">
        <div class="card-heading">
          <h3>Quick Summary</h3>
        </div>

        <h1 style="color:var(--primary)">72%</h1>
        <p class="muted">Overall business growth</p>

        <div class="progress-track">
          <div class="progress-fill" style="width:72%"></div>
        </div>

        <br>

        <p class="positive">↗ Business is growing</p>
        <p class="muted">Compared with the previous month.</p>
      </div>
    </div>

    <div class="card">
      <div class="card-heading">
        <h3>Recent Activity</h3>
        <button class="btn secondary" onclick="navigate('users')">
          View Users
        </button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>USER</th>
              <th>ACTIVITY</th>
              <th>DATE</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Olivia Martin</td>
              <td>Created a project</td>
              <td>Today</td>
              <td>${statusBadge("Active")}</td>
            </tr>
            <tr>
              <td>James Wilson</td>
              <td>Updated profile</td>
              <td>Yesterday</td>
              <td>${statusBadge("Completed")}</td>
            </tr>
            <tr>
              <td>Sophia Brown</td>
              <td>Joined workspace</td>
              <td>Yesterday</td>
              <td>${statusBadge("Pending")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// =====================================
// SCREEN 2: ANALYTICS
// =====================================

function showAnalytics() {
  content.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Analytics</h1>
        <p class="muted">Track your business performance.</p>
      </div>

      <button class="btn primary" onclick="showToast('Analytics exported (demo)')">
        Export Data
      </button>
    </div>

    <div class="stats-grid">
      ${statCard("Visitors", "12,840", "+15.4%", "👁")}
      ${statCard("Page Views", "38,250", "+9.1%", "📄")}
      ${statCard("Bounce Rate", "32.4%", "-4.2%", "↗")}
      ${statCard("Sales", "₹45,600", "+18.6%", "💳")}
    </div>

    <div class="content-grid">
      <div class="card">
        <div class="card-heading">
          <h3>Monthly Performance</h3>
          <select onchange="showToast('Chart period updated')">
            <option>2026</option>
            <option>2025</option>
          </select>
        </div>

        ${chartBars(
          [50, 70, 60, 85, 55, 95, 75],
          ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
        )}
      </div>

      <div class="card">
        <div class="card-heading">
          <h3>Traffic Sources</h3>
        </div>

        <div class="setting-row">
          <span>Direct</span><strong>40%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:40%"></div>
        </div>

        <div class="setting-row">
          <span>Social Media</span><strong>30%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:30%"></div>
        </div>

        <div class="setting-row">
          <span>Search</span><strong>20%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:20%"></div>
        </div>

        <div class="setting-row">
          <span>Other</span><strong>10%</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:10%"></div>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>Performance Summary</h3>
      <br>
      <p class="muted">
        Your sample dashboard data shows positive visitor and revenue
        trends. Use this screen to monitor business performance.
      </p>
    </div>
  `;
}

// =====================================
// SCREEN 3: USERS
// =====================================

function showUsers() {
  content.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>User Management</h1>
        <p class="muted">Manage your workspace members.</p>
      </div>

      <button class="btn primary" onclick="showToast('Invite feature is a demo')">
        + Invite User
      </button>
    </div>

    <div class="card">
      <div class="card-heading">
        <h3>All Users (${users.length})</h3>
        <input
          class="search-input"
          id="userSearch"
          placeholder="Search users..."
          oninput="filterUsers(this.value)"
        >
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody id="userTableBody">
            ${userRows(users)}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function userRows(list) {
  if (!list.length) {
    return `<tr><td colspan="5">No users found.</td></tr>`;
  }

  return list.map((user, index) => `
    <tr>
      <td><strong>${user.name}</strong></td>
      <td>${user.email}</td>
      <td>${user.role}</td>
      <td>${statusBadge(user.status)}</td>
      <td>
        <button class="btn secondary"
          onclick="toggleUserStatus(${users.indexOf(user)})">
          Change status
        </button>
      </td>
    </tr>
  `).join("");
}

function filterUsers(query) {
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(query.toLowerCase()) ||
    user.email.toLowerCase().includes(query.toLowerCase())
  );

  document.getElementById("userTableBody").innerHTML =
    userRows(filtered);
}

function toggleUserStatus(index) {
  users[index].status =
    users[index].status === "Active" ? "Pending" : "Active";

  showUsers();
  showToast("User status updated");
}

// =====================================
// SCREEN 4: PROJECTS
// =====================================

function showProjects() {
  content.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Projects</h1>
        <p class="muted">Manage and monitor your projects.</p>
      </div>

      <button class="btn primary" onclick="openModal()">
        + Create Project
      </button>
    </div>

    <div class="project-grid">
      ${projects.map((project, index) => `
        <div class="card">
          <div class="card-heading">
            <h3>${project.name}</h3>
            <span>⋯</span>
          </div>

          <p class="muted">Owner: ${project.owner}</p>

          <div class="setting-row">
            <span class="muted">Progress</span>
            <strong>${project.progress}%</strong>
          </div>

          <div class="progress-track">
            <div class="progress-fill"
              style="width:${project.progress}%"></div>
          </div>

          <p class="project-meta">
            ${project.progress === 100 ? "Completed" : "In progress"}
          </p>

          <button class="btn secondary full"
            onclick="increaseProgress(${index})">
            Update progress
          </button>

          <button class="btn danger full"
            onclick="deleteProject(${index})">
            Delete project
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function openModal() {
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("projectForm").reset();
}

document.getElementById("closeModal").addEventListener("click", closeModal);

document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target.id === "modalBackdrop") {
    closeModal();
  }
});

document.getElementById("projectForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("projectName").value.trim();
  const owner = document.getElementById("projectOwner").value.trim();
  const progress = Number(document.getElementById("projectProgress").value);

  if (!name || !owner || progress < 0 || progress > 100) {
    showToast("Please enter valid project details");
    return;
  }

  projects.push({ name, owner, progress });

  localStorage.setItem("dashflowProjects", JSON.stringify(projects));

  closeModal();
  showProjects();
  showToast("Project created successfully!");
});

function increaseProgress(index) {
  projects[index].progress =
    Math.min(100, projects[index].progress + 10);

  localStorage.setItem("dashflowProjects", JSON.stringify(projects));

  showProjects();
  showToast("Project progress updated");
}

function deleteProject(index) {
  if (!confirm("Are you sure you want to delete this project?")) {
    return;
  }

  projects.splice(index, 1);

  localStorage.setItem("dashflowProjects", JSON.stringify(projects));

  showProjects();
  showToast("Project deleted");
}

// =====================================
// SCREEN 5: SETTINGS
// =====================================

function showSettings() {
  content.innerHTML = `
    <div class="page-heading">
      <div>
        <h1>Settings</h1>
        <p class="muted">Manage your account and preferences.</p>
      </div>
    </div>

    <div class="content-grid">
      <div class="card">
        <h3>Profile Information</h3>

        <div class="form-group">
          <label>Full Name</label>
          <input id="profileName" value="Jordan Davis">
        </div>

        <div class="form-group">
          <label>Email Address</label>
          <input id="profileEmail" type="email"
            value="jordan@example.com">
        </div>

        <div class="form-group">
          <label>Job Title</label>
          <input id="profileJob" value="Administrator">
        </div>

        <button class="btn primary"
          onclick="saveProfile()">
          Save Changes
        </button>
      </div>

      <div class="card">
        <h3>Preferences</h3>

        <div class="setting-row">
          <div>
            <strong>Email Notifications</strong>
            <p>Receive important email updates.</p>
          </div>

          <input class="switch" type="checkbox"
            ${settings.notifications ? "checked" : ""}
            onchange="updateSetting('notifications', this.checked)">
        </div>

        <div class="setting-row">
          <div>
            <strong>Weekly Reports</strong>
            <p>Receive a weekly activity report.</p>
          </div>

          <input class="switch" type="checkbox"
            ${settings.weeklyReport ? "checked" : ""}
            onchange="updateSetting('weeklyReport', this.checked)">
        </div>

        <div class="setting-row">
          <div>
            <strong>Public Profile</strong>
            <p>Allow others to view your profile.</p>
          </div>

          <input class="switch" type="checkbox"
            ${settings.publicProfile ? "checked" : ""}
            onchange="updateSetting('publicProfile', this.checked)">
        </div>
      </div>
    </div>
  `;
}

function saveProfile() {
  const name = document.getElementById("profileName").value.trim();
  const email = document.getElementById("profileEmail").value.trim();

  if (!name || !email || !email.includes("@")) {
    showToast("Please enter a valid name and email");
    return;
  }

  showToast("Profile updated successfully!");
}

function updateSetting(key, value) {
  settings[key] = value;

  localStorage.setItem("dashflowSettings", JSON.stringify(settings));

  showToast("Preference saved");
}

// =====================================
// START APPLICATION
// =====================================

navigate("overview");
