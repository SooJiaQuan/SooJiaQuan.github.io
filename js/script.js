
/* =================================
   GENERAL SETTINGS
================================= */

const PORTFOLIO_OWNER = "Soo Jia Quan";


// =================================
// MY CLASSES
// =================================

const classes = [

    {
        icon: "💻",
        title: "Introduction to Computing",
        code: "COURSE 101",
        description: "Introduction to computing concepts and fundamentals.",
        lecturer: "Lecturer Name"
    },

    {
        icon: "📊",
        title: "Mathematics",
        code: "COURSE 102",
        description: "Mathematical concepts and problem solving.",
        lecturer: "Lecturer Name"
    },

    {
        icon: "🌐",
        title: "Web Development",
        code: "COURSE 103",
        description: "Learning HTML, CSS and JavaScript.",
        lecturer: "Lecturer Name"
    },

    {
        icon: "📚",
        title: "Academic Communication",
        code: "COURSE 104",
        description: "Academic writing and communication skills.",
        lecturer: "Lecturer Name"
    }

];


// =================================
// MY ASSIGNMENTS
// =================================

const assignments = [

    {
        title: "Assignment 1: Introduction",
        subject: "Introduction to Computing",
        type: "Individual",
        description: "My first individual coursework submission.",
        file: "assets/assignments/assignment1.pdf",
        status: "Completed"
    },

    {
        title: "Assignment 2: Group Project",
        subject: "Web Development",
        type: "Group",
        description: "A collaborative project with my group members.",
        file: "assets/assignments/assignment2.pdf",
        status: "Completed"
    },

    {
        title: "Assignment 3: Research Report",
        subject: "Academic Communication",
        type: "Individual",
        description: "Research, analysis and academic report.",
        file: "#",
        status: "In Progress"
    }

];


// =================================
// MY ACHIEVEMENTS
// =================================

const achievements = [

    {
        icon: "🏆",
        title: "Academic Achievement",
        description: "Insert your academic award or recognition.",
        date: "2026",
        file: "#"
    },

    {
        icon: "📜",
        title: "Certificate of Participation",
        description: "Insert your participation certificate.",
        date: "2026",
        file: "#"
    },

    {
        icon: "⭐",
        title: "Personal Milestone",
        description: "Describe an important personal achievement.",
        date: "2026",
        file: "#"
    }

];


// =================================
// DOCUMENT LIBRARY
// =================================

/*
    DOCUMENT CATEGORIES:

    1. Assignments
    2. Reports
    3. Presentations
    4. Certificates
    5. Others

    HOW TO ADD DOCUMENTS:

    Add the PDF to its appropriate folder.

    Then add a new object to this array.

    Example:

    {
        icon: "📄",
        title: "Database Assignment",
        category: "Assignments",
        description: "Database coursework.",
        file: "assets/documents/assignments/database.pdf"
    }
*/

const documents = [

    {
        icon: "📄",
        title: "Sample Academic Report",
        category: "Reports",
        description: "Placeholder for academic reports and research papers.",
        file: "assets/documents/reports/report1.pdf"
    },

    {
        icon: "📊",
        title: "Sample Presentation",
        category: "Presentations",
        description: "Placeholder for presentation slides.",
        file: "assets/documents/presentations/presentation1.pdf"
    },

    {
        icon: "📜",
        title: "Sample Certificate",
        category: "Certificates",
        description: "Placeholder for certificates and achievements.",
        file: "assets/documents/certificates/certificate1.pdf"
    },

    {
        icon: "📝",
        title: "Sample Assignment",
        category: "Assignments",
        description: "Placeholder for additional coursework.",
        file: "assets/documents/assignments/assignment1.pdf"
    }

];


// =================================
// RESUME CONFIGURATION
// =================================

/*
    To update your resume:

    Replace the PDF inside:

    assets/resume/resume.pdf

    Keep the filename unchanged.

    No JavaScript changes are required.
*/

const resume = {

    title: "Soo Jia Quan - Resume",

    file: "assets/resume/resume.pdf"

};


// =================================
// HELPER FUNCTIONS
// =================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[character];

    });

}


// =================================
// DOCUMENT LINK GENERATOR
// =================================

function createDocumentLink(file, label) {

    if (!file || file === "#") {

        return `
            <span class="document-status">
                Document not uploaded yet
            </span>
        `;

    }

    return `
        <a class="card-link"
           href="${escapeHTML(file)}"
           target="_blank"
           rel="noopener">

            ${escapeHTML(label)} →

        </a>
    `;

}


// =================================
// DISPLAY CLASSES
// =================================

function displayClasses() {

    const container = document.getElementById("class-container");

    if (!container) return;

    container.innerHTML = classes.map(item => `

        <div class="item-card">

            <span class="item-icon">
                ${escapeHTML(item.icon)}
            </span>

            <span class="card-tag">
                ${escapeHTML(item.code)}
            </span>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            <p>
                <strong>Lecturer:</strong>
                ${escapeHTML(item.lecturer)}
            </p>

        </div>

    `).join("");

}


// =================================
// DISPLAY ASSIGNMENTS
// =================================

function displayAssignments(filter = "All") {

    const container = document.getElementById("assignment-container");

    if (!container) return;

    const filtered = filter === "All"
        ? assignments
        : assignments.filter(item => item.type === filter);

    if (filtered.length === 0) {

        container.innerHTML = `
            <div class="document-empty">
                No assignments found.
            </div>
        `;

        return;

    }

    container.innerHTML = filtered.map(item => `

        <div class="item-card">

            <span class="item-icon">📄</span>

            <span class="card-tag">
                ${escapeHTML(item.type)}
            </span>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.subject)}</p>

            <p>${escapeHTML(item.description)}</p>

            <p>
                <strong>Status:</strong>
                ${escapeHTML(item.status)}
            </p>

            ${createDocumentLink(item.file, "View Assignment")}

        </div>

    `).join("");

}


// =================================
// ASSIGNMENT FILTER
// =================================

function filterAssignments(type, button) {

    displayAssignments(type);

    const filterBar = document.querySelector(
        "#assignments .filter-bar"
    );

    if (!filterBar) return;

    filterBar.querySelectorAll(".filter-btn").forEach(btn => {

        btn.classList.remove("active");

    });

    if (button) {

        button.classList.add("active");

    }

}


// =================================
// DISPLAY ACHIEVEMENTS
// =================================

function displayAchievements() {

    const container = document.getElementById("achievement-container");

    if (!container) return;

    container.innerHTML = achievements.map(item => `

        <div class="item-card">

            <span class="item-icon">
                ${escapeHTML(item.icon)}
            </span>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            <span class="card-tag">
                ${escapeHTML(item.date)}
            </span>

            ${createDocumentLink(item.file, "View Certificate")}

        </div>

    `).join("");

}


// =================================
// DISPLAY DOCUMENT LIBRARY
// =================================

function displayDocuments(category = "All") {

    const container = document.getElementById("document-container");

    if (!container) return;

    const filteredDocuments = category === "All"

        ? documents

        : documents.filter(item => item.category === category);


    if (filteredDocuments.length === 0) {

        container.innerHTML = `

            <div class="document-empty">

                <span class="item-icon">📂</span>

                <p>No documents available in this category yet.</p>

            </div>

        `;

        return;

    }


    container.innerHTML = filteredDocuments.map(item => `

        <div class="item-card">

            <span class="item-icon">
                ${escapeHTML(item.icon || "📁")}
            </span>

            <span class="card-tag">
                ${escapeHTML(item.category)}
            </span>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            ${createDocumentLink(item.file, "View Document")}

        </div>

    `).join("");

}


// =================================
// DOCUMENT FILTER
// =================================

function filterDocuments(category, button) {

    displayDocuments(category);

    const filterBar = document.getElementById("document-filters");

    if (!filterBar) return;

    filterBar.querySelectorAll(".filter-btn").forEach(btn => {

        btn.classList.remove("active");

    });

    if (button) {

        button.classList.add("active");

    }

}


// =================================
// RESUME MANAGEMENT
// =================================

function displayResume() {

    const viewButton = document.getElementById("resume-view");

    const downloadButton = document.getElementById("resume-download");

    if (viewButton) {

        viewButton.href = resume.file;

    }

    if (downloadButton) {

        downloadButton.href = resume.file;

        downloadButton.download = "Soo-Jia-Quan-Resume.pdf";

    }

}


// =================================
// DASHBOARD STATISTICS
// =================================

function updateStatistics() {

    const classCount = document.getElementById("class-count");

    const assignmentCount = document.getElementById("assignment-count");

    const achievementCount = document.getElementById("achievement-count");


    if (classCount) {

        classCount.textContent = String(classes.length).padStart(2, "0");

    }

    if (assignmentCount) {

        assignmentCount.textContent = String(assignments.length).padStart(2, "0");

    }

    if (achievementCount) {

        achievementCount.textContent = String(achievements.length).padStart(2, "0");

    }

}


// =================================
// MOBILE SIDEBAR
// =================================

function toggleMenu() {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    sidebar.classList.toggle("show");

}


// =================================
// CLOSE MOBILE SIDEBAR
// =================================

function closeMobileMenu() {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    if (window.innerWidth <= 700) {

        sidebar.classList.remove("show");

    }

}


// =================================
// NAVIGATION HIGHLIGHT
// =================================

function initializeNavigation() {

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", function() {

            navLinks.forEach(item => {

                item.classList.remove("active");

            });

            this.classList.add("active");

            closeMobileMenu();

        });

    });

}


// =================================
// INITIALISE WEBSITE
// =================================

document.addEventListener("DOMContentLoaded", function() {

    displayClasses();

    displayAssignments();

    displayAchievements();

    displayDocuments();

    displayResume();

    updateStatistics();

    initializeNavigation();

});
