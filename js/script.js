
/* =================================
   MY CLASSES
================================= */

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


/* =================================
   MY ASSIGNMENTS
================================= */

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


/* =================================
   MY ACHIEVEMENTS
================================= */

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


/* =================================
   DISPLAY CLASSES
================================= */

function displayClasses() {
    const container = document.getElementById("class-container");

    container.innerHTML = classes.map(item => `
        <div class="item-card">
            <span class="item-icon">${item.icon}</span>
            <span class="card-tag">${item.code}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p><strong>Lecturer:</strong> ${item.lecturer}</p>
        </div>
    `).join("");
}


/* =================================
   DISPLAY ASSIGNMENTS
================================= */

function displayAssignments(filter = "All") {
    const container = document.getElementById("assignment-container");

    const filtered = filter === "All"
        ? assignments
        : assignments.filter(item => item.type === filter);

    if (filtered.length === 0) {
        container.innerHTML = "<p>No assignments found.</p>";
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="item-card">
            <span class="item-icon">📄</span>
            <span class="card-tag">${item.type}</span>
            <h3>${item.title}</h3>
            <p>${item.subject}</p>
            <p>${item.description}</p>
            <p><strong>Status:</strong> ${item.status}</p>
            <a class="card-link"
               href="${item.file}"
               target="_blank">
               View Assignment →
            </a>
        </div>
    `).join("");
}


/* =================================
   ASSIGNMENT FILTER
================================= */

function filterAssignments(type, button) {
    displayAssignments(type);

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


/* =================================
   DISPLAY ACHIEVEMENTS
================================= */

function displayAchievements() {
    const container = document.getElementById("achievement-container");

    container.innerHTML = achievements.map(item => `
        <div class="item-card">
            <span class="item-icon">${item.icon}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <span class="card-tag">${item.date}</span>
            <br>
            <a class="card-link"
               href="${item.file}"
               target="_blank">
               View Certificate →
            </a>
        </div>
    `).join("");
}


/* =================================
   MOBILE SIDEBAR
================================= */

function toggleMenu() {
    document.querySelector(".sidebar").classList.toggle("show");
}


/* =================================
   NAVIGATION HIGHLIGHT
================================= */

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        if (window.innerWidth <= 700) {
            document.querySelector(".sidebar").classList.remove("show");
        }
    });
});


/* =================================
   INITIALISE WEBSITE
================================= */

displayClasses();
displayAssignments();
displayAchievements();
