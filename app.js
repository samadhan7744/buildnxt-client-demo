const DEMO_OTP = "123456";
const SUPPORT_PHONE = "+91 90000 00000";

const state = {
  intent: "",
  phone: "",
  role: "",
  profile: {},
  status: true,
  loading: false,
};

const intentCopy = {
  hire: {
    title: "I Want to Hire / Buy",
    subtitle: "Find verified people, materials, rentals, contractors, and land leads near your site.",
    roles: ["builder", "contractor", "projectManager"],
  },
  sell: {
    title: "I Want to Work / Sell",
    subtitle: "Get nearby construction demand for your skills, inventory, equipment, or plot.",
    roles: ["labour", "engineer", "plotOwner", "supplier", "rentalProvider"],
  },
};

const roles = {
  labour: {
    label: "Labour",
    glyph: "L",
    summary: "Trade workers looking for nearby active sites.",
    dashboardTitle: "Nearby active sites",
    dashboardSubtitle: "Sites requiring your trade today",
  },
  engineer: {
    label: "Engineer",
    glyph: "E",
    summary: "Civil, site, billing, safety, and project engineering roles.",
    dashboardTitle: "Open engineering roles",
    dashboardSubtitle: "Site engineer and project manager openings",
  },
  builder: {
    label: "Builder",
    glyph: "B",
    summary: "Create demand for manpower, materials, rentals, and contractors.",
    dashboardTitle: "Nearby supply network",
    dashboardSubtitle: "Labour, suppliers, rentals, and contractors around you",
  },
  projectManager: {
    label: "Project Manager",
    glyph: "PM",
    summary: "Manage fast site requirements and local vendor discovery.",
    dashboardTitle: "Nearby site support",
    dashboardSubtitle: "Available people and vendors near your active project",
  },
  contractor: {
    label: "Contractor",
    glyph: "C",
    summary: "Promote specialist teams and manpower capacity.",
    dashboardTitle: "Nearby project requirements",
    dashboardSubtitle: "Builders looking for contractor capacity",
  },
  supplier: {
    label: "Supplier",
    glyph: "S",
    summary: "Reach buyers looking for construction materials.",
    dashboardTitle: "Nearby material leads",
    dashboardSubtitle: "Buyers requesting quotes in your delivery radius",
  },
  rentalProvider: {
    label: "Rental Provider",
    glyph: "R",
    summary: "List machinery, vehicles, operators, and rental rates.",
    dashboardTitle: "Machinery rental leads",
    dashboardSubtitle: "Sites looking for equipment and operators",
  },
  plotOwner: {
    label: "Plot Owner",
    glyph: "P",
    summary: "Share sale or lease opportunities with builders and investors.",
    dashboardTitle: "Plot inquiries nearby",
    dashboardSubtitle: "Builders and investors looking for land",
  },
};

const formFields = {
  labour: [
    { id: "fullName", label: "Full Name", type: "text", placeholder: "Ramesh Shinde" },
    { id: "tradeType", label: "Trade Type", type: "select", options: ["Mason", "Bar Bender", "Carpenter", "Painter", "Electrician", "Plumber", "Helper"] },
    { id: "expectedDailyWage", label: "Expected Daily Wage", type: "select", options: ["Rs 600 - Rs 800", "Rs 800 - Rs 1,000", "Rs 1,000 - Rs 1,300", "Rs 1,300+"] },
    { id: "currentLocation", label: "Current Location", type: "location", placeholder: "Wakad, Pune" },
    { id: "availability", label: "Available for work", type: "toggle", checked: true },
  ],
  engineer: [
    { id: "fullName", label: "Full Name", type: "text", placeholder: "Aditi Patil" },
    { id: "qualification", label: "Qualification", type: "select", options: ["Diploma Civil", "BE Civil", "B.Tech Civil", "M.Tech Construction", "Safety Certification"] },
    { id: "roleType", label: "Role Type", type: "select", options: ["Site Engineer", "Billing Engineer", "Planning Engineer", "Project Manager", "Safety Officer"] },
    { id: "experience", label: "Years of Experience", type: "select", options: ["0-1 years", "2-4 years", "5-8 years", "9+ years"] },
    { id: "skills", label: "Skills", type: "select", options: ["AutoCAD", "Billing", "Quantity Survey", "Execution", "Quality Control", "Safety"] },
    { id: "expectedFees", label: "Expected Salary / Fees", type: "select", options: ["Rs 25k - Rs 40k/month", "Rs 40k - Rs 65k/month", "Rs 65k+/month", "Consulting fees"] },
    { id: "resume", label: "Resume Upload", type: "file" },
  ],
  builder: [
    { id: "fullName", label: "Full Name", type: "text", placeholder: "Nikhil Jain" },
    { id: "companyName", label: "Company Name", type: "text", placeholder: "Jain Buildcon" },
    { id: "projectName", label: "Active Project Name", type: "text", placeholder: "Buildnxt Heights" },
    { id: "siteAddress", label: "Project Site Address", type: "location", placeholder: "Hinjewadi Phase 2, Pune" },
    { id: "requirement", label: "Current Requirement", type: "select", options: ["Labour Team", "Cement / Steel", "Excavator Rental", "Electrical Contractor", "Site Engineer"] },
  ],
  projectManager: [
    { id: "fullName", label: "Full Name", type: "text", placeholder: "Meera Kulkarni" },
    { id: "companyName", label: "Company Name", type: "text", placeholder: "UrbanRise Projects" },
    { id: "projectName", label: "Active Project Name", type: "text", placeholder: "Tower A Finishing Work" },
    { id: "siteAddress", label: "Project Site Address", type: "location", placeholder: "Baner, Pune" },
    { id: "requirement", label: "Current Requirement", type: "select", options: ["Finishing Labour", "Tiles Supplier", "Safety Officer", "Concrete Pump", "Plumbing Contractor"] },
  ],
  contractor: [
    { id: "firmName", label: "Full Name / Firm Name", type: "text", placeholder: "Shree Sai Contractors" },
    { id: "contractorType", label: "Contractor Type", type: "select", options: ["Civil", "MEP", "Finishing", "Waterproofing", "Interior", "Earthwork"] },
    { id: "specialization", label: "Specialization", type: "select", options: ["RCC", "Blockwork", "Plaster", "Painting", "Electrical", "Plumbing"] },
    { id: "radius", label: "Operating Radius", type: "select", options: ["5 km", "10 km", "25 km", "50 km+"] },
    { id: "capacity", label: "Manpower Capacity", type: "select", options: ["1-10 workers", "11-30 workers", "31-75 workers", "75+ workers"] },
  ],
  supplier: [
    { id: "businessName", label: "Business Name", type: "text", placeholder: "Metro Steel Traders" },
    { id: "materialCategory", label: "Material Category", type: "select", options: ["Cement", "Steel", "Sand", "Aggregate", "Tiles", "Electrical", "Plumbing"] },
    { id: "gstPan", label: "GST/PAN Optional", type: "text", placeholder: "Optional" },
    { id: "deliveryRadius", label: "Delivery Radius", type: "select", options: ["5 km", "10 km", "25 km", "50 km+"] },
    { id: "moq", label: "Minimum Order Quantity", type: "select", options: ["No minimum", "1 truck", "5 MT", "10 MT", "Project basis"] },
    { id: "deliveries", label: "Open for deliveries", type: "toggle", checked: true },
  ],
  rentalProvider: [
    { id: "businessName", label: "Business Name", type: "text", placeholder: "Prakash Equipment Rentals" },
    { id: "inventory", label: "Equipment Inventory", type: "select", options: ["JCB", "Excavator", "Concrete Mixer", "Tower Crane", "Scaffolding", "Transit Mixer"] },
    { id: "rentalRate", label: "Rental Rate", type: "select", options: ["Hourly", "Daily", "Weekly", "Monthly", "Project basis"] },
    { id: "operatorFuel", label: "Operator/Fuel Included", type: "select", options: ["Operator included", "Fuel included", "Both included", "Not included"] },
    { id: "deposit", label: "Security Deposit", type: "select", options: ["No deposit", "Rs 10,000", "Rs 25,000", "Rs 50,000+", "Negotiable"] },
    { id: "transport", label: "Transport Cost", type: "select", options: ["Included", "Extra as actuals", "Within 10 km free", "Negotiable"] },
    { id: "availability", label: "Available for booking", type: "toggle", checked: true },
  ],
  plotOwner: [
    { id: "ownerName", label: "Owner Name", type: "text", placeholder: "Sanjay Pawar" },
    { id: "plotLocation", label: "Plot Location", type: "location", placeholder: "Tathawade, Pune" },
    { id: "plotSize", label: "Plot Size", type: "select", options: ["Under 2,000 sq ft", "2,000 - 5,000 sq ft", "5,000 - 10,000 sq ft", "1 acre+"] },
    { id: "saleLease", label: "Sale / Lease", type: "select", options: ["Sale", "Lease", "Joint Development", "Open to discuss"] },
    { id: "price", label: "Expected Price", type: "select", options: ["Under Rs 50L", "Rs 50L - Rs 1Cr", "Rs 1Cr - Rs 5Cr", "Rs 5Cr+", "On request"] },
    { id: "contactNumber", label: "Contact Number", type: "tel", placeholder: "9876543210" },
  ],
};

const dashboardData = {
  labour: [
    { title: "VTP Skylight Site", meta: "2.4 km away, Mason team required", rate: "Rs 950/day", badge: "Starts today", actions: ["Call Builder", "I'm Interested"] },
    { title: "Baner Commercial Tower", meta: "4.1 km away, Bar benders needed", rate: "Rs 1,150/day", badge: "12 workers", actions: ["Call Builder", "I'm Interested"] },
    { title: "Hinjewadi Phase 3 Villas", meta: "6.8 km away, Helpers and painters", rate: "Rs 750/day", badge: "Food available", actions: ["Call Builder", "I'm Interested"] },
  ],
  builder: [
    { title: "Ramesh Labour Group", meta: "1.8 km away, 18 masons available", rate: "Rs 900/day", badge: "Verified", actions: ["Hire", "Call"] },
    { title: "Metro Steel Traders", meta: "3.5 km away, TMT and binding wire", rate: "Quote in 10 min", badge: "Supplier", actions: ["Send RFQ", "Call"] },
    { title: "Prakash Equipment Rentals", meta: "5.2 km away, JCB and mixer", rate: "Rs 7,500/day", badge: "Rental", actions: ["Book", "Call"] },
  ],
  projectManager: [
    { title: "Finishing Labour Team", meta: "2.2 km away, 22 workers available", rate: "Rs 850/day", badge: "Available", actions: ["Hire", "Call"] },
    { title: "Reliable Tiles Depot", meta: "4.7 km away, wall and floor tiles", rate: "Rs 42/sq ft", badge: "Fast delivery", actions: ["Send RFQ", "Call"] },
    { title: "Safety Officer Lead", meta: "6.1 km away, 5 years experience", rate: "Rs 48k/month", badge: "Engineer", actions: ["Shortlist", "Call"] },
  ],
  contractor: [
    { title: "Aurum Residency", meta: "3.1 km away, plaster contractor needed", rate: "Rs 24/sq ft", badge: "Site visit", actions: ["Interested", "Call Builder"] },
    { title: "Logistics Park Shed", meta: "7.5 km away, MEP scope open", rate: "BOQ shared", badge: "Large work", actions: ["Send Profile", "Call Builder"] },
    { title: "Riverside Villas", meta: "9.2 km away, waterproofing package", rate: "Quote requested", badge: "Urgent", actions: ["Send Quote", "Call Builder"] },
  ],
  supplier: [
    { title: "Skyline Phase 2", meta: "2.9 km away, 300 bags cement", rate: "Quote today", badge: "Material lead", actions: ["Send Quote", "Call Buyer"] },
    { title: "Metro Mall Fitout", meta: "5.4 km away, electrical materials", rate: "Bulk order", badge: "GST buyer", actions: ["Send Quote", "Call Buyer"] },
    { title: "Hinjewadi Villas", meta: "8.6 km away, steel and sand", rate: "Recurring", badge: "Priority", actions: ["Send Quote", "Call Buyer"] },
  ],
  rentalProvider: [
    { title: "Excavation at Ravet", meta: "2.7 km away, JCB for 3 days", rate: "Send rate", badge: "Operator needed", actions: ["Send Rate", "Call Buyer"] },
    { title: "Concrete Pour, Wakad", meta: "6.2 km away, mixer required", rate: "Tonight", badge: "Urgent", actions: ["Send Rate", "Call Buyer"] },
    { title: "Scaffolding Lead", meta: "7.1 km away, 18,000 sq ft facade", rate: "Monthly", badge: "Repeat work", actions: ["Send Rate", "Call Buyer"] },
  ],
  engineer: [
    { title: "Site Engineer, Baner", meta: "3.2 km away, RCC execution", rate: "Rs 45k/month", badge: "Immediate", actions: ["Apply", "Call"] },
    { title: "Billing Engineer", meta: "5.5 km away, contractor billing", rate: "Rs 55k/month", badge: "AutoCAD", actions: ["Apply", "Call"] },
    { title: "Project Manager", meta: "9.4 km away, residential tower", rate: "Rs 85k/month", badge: "8+ years", actions: ["Apply", "Call"] },
  ],
  plotOwner: [
    { title: "Builder inquiry, Ravet", meta: "2.1 km away, 7,000 sq ft plot", rate: "JV option", badge: "Investor", actions: ["Contact", "Share Details"] },
    { title: "Warehouse developer", meta: "6.9 km away, 1 acre requirement", rate: "Lease", badge: "Commercial", actions: ["Contact", "Share Details"] },
    { title: "Villa project buyer", meta: "8.3 km away, NA plot preferred", rate: "Sale", badge: "Ready buyer", actions: ["Contact", "Share Details"] },
  ],
};

const pinPositions = [
  { x: 18, y: 30, kind: "" },
  { x: 74, y: 24, kind: "alt" },
  { x: 63, y: 68, kind: "good" },
  { x: 31, y: 72, kind: "alt" },
  { x: 84, y: 54, kind: "" },
];

const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const toast = document.querySelector("#toast");

function renderDemoBadge() {
  return `<span class="demo-badge" title="Frontend mock data demo">Demo Mode</span>`;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <strong>Buildnxt.com — Construction Network Platform</strong>
        <span>Demo support: ${SUPPORT_PHONE}</span>
      </div>
    </footer>
  `;
}

function resetViewport() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function renderLanding() {
  app.className = "app-shell";
  app.innerHTML = `
    <header class="topbar">
      <nav class="nav" aria-label="Main navigation">
        <a class="brand" href="#" data-action="home" aria-label="Buildnxt.com home">
          <span class="brand-mark">B</span>
          <span>Buildnxt.com</span>
        </a>
        <div class="nav-right">
          ${renderDemoBadge()}
          <div class="nav-actions">
            <button class="btn btn-light btn-small" data-action="how">How it works</button>
            <button class="btn btn-dark btn-small" data-action="start" data-intent="hire">Start demo</button>
          </div>
        </div>
      </nav>
    </header>
    <main class="section hero">
      <section class="hero-copy" aria-labelledby="hero-title">
        <span class="eyebrow"><span class="live-dot"></span> Construction network for India</span>
        <h1 id="hero-title">India's Digital Hub for Construction Manpower, Materials, and Sites.</h1>
        <p class="hero-text">
          One mobile-first place for builders, contractors, engineers, labour, suppliers, rental providers, and plot owners to find nearby opportunities.
        </p>
        <div class="cta-row" aria-label="Choose your Buildnxt journey">
          <button class="btn btn-primary" data-action="start" data-intent="hire">I Want to Hire / Buy</button>
          <button class="btn btn-dark" data-action="start" data-intent="sell">I Want to Work / Sell</button>
          <button class="btn btn-ghost" data-action="how">How Buildnxt Works</button>
        </div>
        <div class="trust-row" aria-label="Demo highlights">
          <div class="trust-pill"><strong>8</strong><span>role journeys</span></div>
          <div class="trust-pill"><strong>Geo</strong><span>nearby leads</span></div>
          <div class="trust-pill"><strong>OTP</strong><span>demo login</span></div>
        </div>
      </section>
      <section class="hero-visual" aria-label="Construction site visual">
        <div class="site-crane"></div>
        <div class="site-hook"></div>
        <div class="site-skyline"></div>
        <div class="site-beam"></div>
        <div class="site-worker"></div>
        <div class="site-base"></div>
        <div class="visual-card">
          <div class="visual-card-top">
            <strong>Live Site Demand</strong>
            <span class="badge">Pune region</span>
          </div>
          <div class="lead-stack">
            <div class="lead-row"><span class="lead-icon">M</span><span>Masons needed near Wakad</span><strong>2.4 km</strong></div>
            <div class="lead-row"><span class="lead-icon">S</span><span>Steel quote requested</span><strong>10 min</strong></div>
            <div class="lead-row"><span class="lead-icon">R</span><span>JCB rental lead open</span><strong>Today</strong></div>
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
  resetViewport();
}

function renderLogin() {
  app.className = "app-shell";
  const copy = intentCopy[state.intent];
  app.innerHTML = `
    <header class="topbar">
      <nav class="nav" aria-label="Login navigation">
        <button class="brand" data-action="home" aria-label="Back to landing">
          <span class="brand-mark">B</span>
          <span>Buildnxt.com</span>
        </button>
        <div class="nav-right">
          ${renderDemoBadge()}
          <button class="btn btn-light btn-small" data-action="home">Back</button>
        </div>
      </nav>
    </header>
    <main class="page">
      <section class="panel" aria-labelledby="login-title">
        <div class="stepper" aria-hidden="true">
          <span class="step is-active"></span><span class="step"></span><span class="step"></span>
        </div>
        <div class="panel-header">
          <span class="eyebrow">${copy.title}</span>
          <h2 id="login-title">Login with mobile number</h2>
          <p>${copy.subtitle}</p>
        </div>
        <form class="form" data-form="phone">
          <div class="field">
            <label for="mobile">Mobile Number</label>
            <input id="mobile" name="mobile" inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="9876543210" required />
            <p class="field-help">No SMS is sent in this demo. Use any 10 digit number.</p>
            <p class="error-text" data-error="mobile">Enter a valid 10 digit mobile number.</p>
          </div>
          <button class="btn btn-primary" type="submit">Send Demo OTP</button>
        </form>
      </section>
    </main>
    ${renderFooter()}
  `;
  resetViewport();
}

function renderOtp() {
  app.innerHTML = `
    <header class="topbar">
      <nav class="nav" aria-label="OTP navigation">
        <button class="brand" data-action="home" aria-label="Back to landing">
          <span class="brand-mark">B</span>
          <span>Buildnxt.com</span>
        </button>
        <div class="nav-right">
          ${renderDemoBadge()}
          <button class="btn btn-light btn-small" data-action="login">Change number</button>
        </div>
      </nav>
    </header>
    <main class="page">
      <section class="panel" aria-labelledby="otp-title">
        <div class="stepper" aria-hidden="true">
          <span class="step is-active"></span><span class="step is-active"></span><span class="step"></span>
        </div>
        <div class="panel-header">
          <span class="eyebrow">Demo OTP: ${DEMO_OTP}</span>
          <h2 id="otp-title">Verify your mobile number</h2>
          <p>Enter the six digit demo OTP to continue. This demo does not connect to a paid SMS API.</p>
        </div>
        <form class="form" data-form="otp">
          <div class="field">
            <label for="otp">OTP Verification</label>
            <input id="otp" name="otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="123456" required />
            <p class="error-text" data-error="otp">Incorrect OTP. Use 123456 for the demo.</p>
          </div>
          <button class="btn btn-primary" type="submit">Verify OTP</button>
        </form>
      </section>
    </main>
    ${renderFooter()}
  `;
  resetViewport();
}

function renderIdentity() {
  const copy = intentCopy[state.intent];
  const roleCards = copy.roles
    .map((roleId) => {
      const role = roles[roleId];
      return `
        <button class="role-card" data-action="select-role" data-role="${roleId}">
          <span class="role-glyph">${role.glyph}</span>
          <span>
            <strong>${role.label}</strong>
            <p>${role.summary}</p>
          </span>
        </button>
      `;
    })
    .join("");

  app.innerHTML = `
    <header class="topbar">
      <nav class="nav" aria-label="Identity navigation">
        <button class="brand" data-action="home" aria-label="Back to landing">
          <span class="brand-mark">B</span>
          <span>Buildnxt.com</span>
        </button>
        <div class="nav-right">
          ${renderDemoBadge()}
          <button class="btn btn-light btn-small" data-action="login">Restart</button>
        </div>
      </nav>
    </header>
    <main class="page">
      <section class="panel" aria-labelledby="identity-title">
        <div class="stepper" aria-hidden="true">
          <span class="step is-active"></span><span class="step is-active"></span><span class="step is-active"></span>
        </div>
        <div class="panel-header">
          <span class="eyebrow">${copy.title}</span>
          <h2 id="identity-title">Choose your identity</h2>
          <p>Buildnxt personalizes the quick form and geo dashboard based on this role.</p>
        </div>
        <div class="role-grid">
          ${roleCards}
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
  resetViewport();
}

function renderRoleForm() {
  const role = roles[state.role];
  const fields = formFields[state.role].map(renderField).join("");

  app.innerHTML = `
    <header class="topbar">
      <nav class="nav" aria-label="Form navigation">
        <button class="brand" data-action="home" aria-label="Back to landing">
          <span class="brand-mark">B</span>
          <span>Buildnxt.com</span>
        </button>
        <div class="nav-right">
          ${renderDemoBadge()}
          <button class="btn btn-light btn-small" data-action="identity">Change role</button>
        </div>
      </nav>
    </header>
    <main class="page">
      <section class="panel" aria-labelledby="form-title">
        <div class="panel-header">
          <span class="eyebrow">${role.label} onboarding</span>
          <h2 id="form-title">Complete a quick profile</h2>
          <p>Short, dropdown-led inputs keep the demo fast while showing the intended production flow.</p>
        </div>
        <form class="form two-col" data-form="role">
          ${fields}
          <div class="form-actions">
            <button class="btn btn-primary" type="submit">${state.loading ? "Creating dashboard..." : "View Geo Dashboard"}</button>
          </div>
        </form>
      </section>
    </main>
    ${renderFooter()}
  `;
  resetViewport();
}

function renderField(field) {
  if (field.type === "select") {
    const options = field.options.map((option) => `<option value="${option}">${option}</option>`).join("");
    return `
      <div class="field">
        <label for="${field.id}">${field.label}</label>
        <select id="${field.id}" name="${field.id}" required>
          <option value="">Select ${field.label}</option>
          ${options}
        </select>
      </div>
    `;
  }

  if (field.type === "toggle") {
    return `
      <label class="inline-field">
        <span>
          <strong>${field.label}</strong>
          <p class="field-help">Visible on your Buildnxt dashboard.</p>
        </span>
        <span class="switch">
          <input type="checkbox" name="${field.id}" ${field.checked ? "checked" : ""} />
          <span class="slider"></span>
        </span>
      </label>
    `;
  }

  if (field.type === "location") {
    return `
      <div class="field field-wide">
        <label for="${field.id}">${field.label}</label>
        <input id="${field.id}" name="${field.id}" type="text" placeholder="${field.placeholder}" required />
        <button class="btn btn-light btn-small" type="button" data-action="detect-location" data-target="${field.id}">Detect My Location</button>
      </div>
    `;
  }

  if (field.type === "file") {
    return `
      <div class="field field-wide">
        <label for="${field.id}">${field.label}</label>
        <input id="${field.id}" name="${field.id}" type="file" aria-describedby="${field.id}-help" />
        <p class="field-help" id="${field.id}-help">Placeholder only. Files are not uploaded in this demo.</p>
      </div>
    `;
  }

  return `
    <div class="field">
      <label for="${field.id}">${field.label}</label>
      <input id="${field.id}" name="${field.id}" type="${field.type}" placeholder="${field.placeholder || ""}" required />
    </div>
  `;
}

function renderDashboard() {
  const role = roles[state.role];
  const displayName = pickProfileName();
  const data = dashboardData[state.role] || [];
  const hasLeads = data.length > 0;
  const pins = pinPositions
    .map(
      (pin, index) => `
        <button class="pin ${pin.kind}" style="left:${pin.x}%;top:${pin.y}%" data-action="pin" data-index="${index + 1}" aria-label="Map lead ${index + 1}">
          <span>${index + 1}</span>
        </button>
      `
    )
    .join("");
  const cards = data.map(renderLeadCard).join("");

  app.className = "dashboard";
  app.innerHTML = `
    <header class="dash-top">
      <div class="dash-profile">
        <div class="profile-main">
          <span class="profile-icon">${role.glyph}</span>
          <span>
            <h2>${displayName}</h2>
            <p>${role.label} <span class="status-dot"></span> ${state.status ? "Active" : "Paused"}</p>
          </span>
        </div>
        <div class="dash-actions">
          ${renderDemoBadge()}
          <label class="switch" aria-label="Profile status">
            <input type="checkbox" data-action="status" ${state.status ? "checked" : ""} />
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </header>
    <main>
      <section class="map-wrap" aria-label="${role.dashboardTitle}">
        ${renderFilters()}
        <div class="map">
          <div class="map-center">${role.glyph}</div>
          ${hasLeads ? pins : ""}
          <div class="map-status ${hasLeads ? "" : "is-empty"}">
            <strong>${hasLeads ? "Live demo leads" : "No nearby leads yet"}</strong>
            <span>${hasLeads ? "Mock pins refreshed for client presentation" : "New pins will appear when matching data is available."}</span>
          </div>
        </div>
      </section>
      <section class="sheet" aria-labelledby="sheet-title">
        <div class="sheet-handle"></div>
        <div class="sheet-head">
          <div>
            <h3 id="sheet-title">${role.dashboardTitle}</h3>
            <p>${role.dashboardSubtitle}</p>
          </div>
          <button class="btn btn-light btn-small" data-action="home">Exit demo</button>
        </div>
        <div class="cards">
          ${cards || renderEmptyState(role)}
        </div>
      </section>
      ${renderFooter()}
    </main>
  `;
  resetViewport();
}

function renderFilters() {
  if (!["builder", "projectManager"].includes(state.role)) {
    return "";
  }

  return `
    <div class="filter-strip" aria-label="Lead filters">
      <button class="chip is-active" data-action="filter">All</button>
      <button class="chip" data-action="filter">Trade</button>
      <button class="chip" data-action="filter">Material</button>
      <button class="chip" data-action="filter">Distance</button>
      <button class="chip" data-action="filter">Rate</button>
    </div>
  `;
}

function renderLeadCard(item) {
  return `
    <article class="lead-card">
      <div class="lead-card-top">
        <div>
          <h4>${item.title}</h4>
          <p>${item.meta}</p>
        </div>
        <span class="badge">${item.badge}</span>
      </div>
      <strong>${item.rate}</strong>
      <div class="card-actions">
        ${item.actions.map((action, index) => `<button class="btn ${index === 0 ? "btn-primary" : "btn-light"} btn-small" data-action="lead-action">${action}</button>`).join("")}
      </div>
    </article>
  `;
}

function renderEmptyState(role) {
  return `
    <article class="empty-card">
      <span class="role-glyph">${role.glyph}</span>
      <div>
        <h4>No matching leads right now</h4>
        <p>Buildnxt will show verified nearby opportunities here once production matching, maps, and backend data are connected.</p>
      </div>
    </article>
  `;
}

function pickProfileName() {
  return (
    state.profile.fullName ||
    state.profile.firmName ||
    state.profile.businessName ||
    state.profile.ownerName ||
    roles[state.role].label
  );
}

function openHowModal() {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="how-title">
      <section class="modal">
        <div class="modal-head">
          <h2 id="how-title">How Buildnxt Works</h2>
          <button class="btn btn-light btn-small" data-action="close-modal" aria-label="Close modal">Close</button>
        </div>
        <div class="modal-body">
          <div class="work-step"><strong>1</strong><p><b>Choose your journey.</b> Hire or buy for a site, or work and sell into nearby demand.</p></div>
          <div class="work-step"><strong>2</strong><p><b>Verify by mobile.</b> The demo uses OTP ${DEMO_OTP}; production can plug into an SMS provider.</p></div>
          <div class="work-step"><strong>3</strong><p><b>Create a quick profile.</b> Role-specific forms collect only the details needed to match demand.</p></div>
          <div class="work-step"><strong>4</strong><p><b>Act on geo leads.</b> The dashboard shows map pins, local cards, and direct call or WhatsApp actions.</p></div>
        </div>
      </section>
    </div>
  `;
}

function closeModal() {
  modalRoot.innerHTML = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function collectForm(form) {
  const data = {};
  const formData = new FormData(form);
  formData.forEach((value, key) => {
    data[key] = value;
  });

  form.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    data[checkbox.name] = checkbox.checked;
  });

  return data;
}

function handleSubmit(event) {
  const form = event.target.closest("form");
  if (!form) {
    return;
  }

  event.preventDefault();
  const formType = form.dataset.form;

  if (formType === "phone") {
    const mobile = form.mobile.value.trim();
    const error = form.querySelector('[data-error="mobile"]');
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      error.classList.add("is-visible");
      return;
    }
    state.phone = mobile;
    showToast("Demo OTP generated: 123456");
    renderOtp();
  }

  if (formType === "otp") {
    const error = form.querySelector('[data-error="otp"]');
    if (form.otp.value.trim() !== DEMO_OTP) {
      error.classList.add("is-visible");
      return;
    }
    showToast("Mobile verified");
    renderIdentity();
  }

  if (formType === "role") {
    state.profile = collectForm(form);
    state.loading = true;
    renderRoleForm();
    window.setTimeout(() => {
      state.loading = false;
      showToast("Dashboard ready");
      renderDashboard();
    }, 600);
  }
}

function handleClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) {
    return;
  }

  event.preventDefault();
  const action = target.dataset.action;

  if (action === "home") {
    state.intent = "";
    state.role = "";
    state.profile = {};
    state.status = true;
    closeModal();
    renderLanding();
  }

  if (action === "start") {
    state.intent = target.dataset.intent;
    renderLogin();
  }

  if (action === "how") {
    openHowModal();
  }

  if (action === "close-modal") {
    closeModal();
  }

  if (action === "login") {
    renderLogin();
  }

  if (action === "identity") {
    renderIdentity();
  }

  if (action === "select-role") {
    state.role = target.dataset.role;
    renderRoleForm();
  }

  if (action === "detect-location") {
    const input = document.querySelector(`#${target.dataset.target}`);
    if (input) {
      input.value = "Pune, Maharashtra (demo detected)";
      showToast("Demo location detected");
    }
  }

  if (action === "pin") {
    showToast(`Map lead ${target.dataset.index} selected`);
  }

  if (action === "lead-action") {
    showToast(`${target.textContent.trim()} request saved for demo`);
  }

  if (action === "filter") {
    document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("is-active"));
    target.classList.add("is-active");
    showToast(`${target.textContent.trim()} filter applied`);
  }
}

function handleChange(event) {
  const target = event.target;
  if (target.matches('[data-action="status"]')) {
    state.status = target.checked;
    showToast(state.status ? "Profile is active" : "Profile is paused");
    renderDashboard();
  }
}

document.addEventListener("submit", handleSubmit);
document.addEventListener("click", handleClick);
document.addEventListener("change", handleChange);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

renderLanding();
