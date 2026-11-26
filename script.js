
// =====================================
// OUTREACH ACTIVITIES
// Edit the details of each activity here
// =====================================

const activities = [
    {
        title: "Outreach Activity 1",
        shortDescription: "Brief introduction to the first outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of this outreach activity here. Explain the objective, what was conducted, the participants, the community involved and the impact of the programme.",
        outcome: "Write the outcomes and impact of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    },
    {
        title: "Outreach Activity 2",
        shortDescription: "Brief introduction to the second outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of the second activity here.",
        outcome: "Add the outcome of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    },
    {
        title: "Outreach Activity 3",
        shortDescription: "Brief introduction to the third outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of the third activity here.",
        outcome: "Add the outcome of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    },
    {
        title: "Outreach Activity 4",
        shortDescription: "Brief introduction to the fourth outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of the fourth activity here.",
        outcome: "Add the outcome of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    },
    {
        title: "Outreach Activity 5",
        shortDescription: "Brief introduction to the fifth outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of the fifth activity here.",
        outcome: "Add the outcome of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    },
    {
        title: "Outreach Activity 6",
        shortDescription: "Brief introduction to the sixth outreach programme.",
        date: "Add date",
        location: "Add location",
        teachers: "Add participating teachers",
        students: "Add participating students",
        description: "Write the complete description of the sixth activity here.",
        outcome: "Add the outcome of the programme here.",
        images: [
            "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80"
        ],
        video: ""
    }
];


// =====================================
// DISPLAY OUTREACH CARDS
// =====================================

const activityGrid = document.getElementById("activityGrid");

activities.forEach((activity, index) => {
    activityGrid.innerHTML += `
        <div class="activity-card" onclick="openActivity(${index})">
            <img src="${activity.images[0]}" alt="${activity.title}">
            <div class="activity-card-content">
                <span class="activity-number">ACTIVITY ${index + 1}</span>
                <h3>${activity.title}</h3>
                <p>${activity.shortDescription}</p>
                <span class="read-more">View Details →</span>
            </div>
        </div>
    `;
});


// =====================================
// OPEN OUTREACH DETAIL
// =====================================

function openActivity(index) {
    const activity = activities[index];

    const gallery = activity.images.map(image => `
        <img src="${image}" alt="Photo from ${activity.title}">
    `).join("");

    let videoHTML = "";

    if (activity.video) {
        const videoURL = convertToEmbedURL(activity.video);

        videoHTML = `
            <div class="video-container">
                <h3 class="sub-heading">Activity Video</h3>
                <iframe src="${videoURL}" allowfullscreen></iframe>
            </div>
        `;
    } else {
        videoHTML = `
            <div class="feature-box">
                <h4>Activity Video</h4>
                <p>Video will be added here.</p>
            </div>
        `;
    }

    document.getElementById("activityDetails").innerHTML = `
        <p class="small-title">OUTREACH PROGRAMME</p>

        <h2 class="modal-title">${activity.title}</h2>

        <div class="detail-info">
            <p><strong>Date:</strong> ${activity.date}</p>
            <p><strong>Location:</strong> ${activity.location}</p>
            <p><strong>Participating Teachers:</strong> ${activity.teachers}</p>
            <p><strong>Participating Students:</strong> ${activity.students}</p>
        </div>

        <h3 class="sub-heading">About the Activity</h3>
        <p class="detail-description">${activity.description}</p>

        <h3 class="sub-heading">Outcome & Impact</h3>
        <p class="detail-description">${activity.outcome}</p>

        <h3 class="sub-heading">Photo Gallery</h3>
        <div class="gallery-grid">${gallery}</div>

        ${videoHTML}
    `;

    document.getElementById("activityModal").classList.add("active");
}


// =====================================
// VIDEO URL CONVERTER
// =====================================

function convertToEmbedURL(url) {
    if (url.includes("youtu.be/")) {
        const id = url.split("youtu.be/")[1].split("?")[0];
        return "https://www.youtube.com/embed/" + id;
    }

    if (url.includes("youtube.com/watch?v=")) {
        const id = url.split("v=")[1].split("&")[0];
        return "https://www.youtube.com/embed/" + id;
    }

    if (url.includes("youtube.com/embed/")) {
        return url;
    }

    return url;
}


// =====================================
// CLOSE OUTREACH MODAL
// =====================================

document.getElementById("closeModal").onclick = function () {
    document.getElementById("activityModal").classList.remove("active");
};


// =====================================
// TEAMS DATA
// Edit the team names and members here
// =====================================

const teams = [
    {
        name: "Team Name 1",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    },
    {
        name: "Team Name 2",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    },
    {
        name: "Team Name 3",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    },
    {
        name: "Team Name 4",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    },
    {
        name: "Team Name 5",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    },
    {
        name: "Team Name 6",
        description: "Description of this team.",
        hod: "HOD Name",
        coordinators: ["Faculty Coordinator 1", "Faculty Coordinator 2"],
        leader: "Student Leader Name",
        students: ["Student 1", "Student 2", "Student 3", "Student 4"]
    }
];


// =====================================
// DISPLAY TEAM CARDS
// =====================================

const teamGrid = document.getElementById("teamGrid");

teams.forEach((team, index) => {
    teamGrid.innerHTML += `
        <div class="team-card" onclick="openTeam(${index})">
            <div class="team-icon">♧</div>
            <h3>${team.name}</h3>
            <p>${team.description}</p>
            <span class="read-more">Meet the Team →</span>
        </div>
    `;
});


// =====================================
// OPEN TEAM DETAILS
// =====================================

function openTeam(index) {
    const team = teams[index];

    const coordinatorHTML = team.coordinators.map(name => `
        <div class="modal-person">
            <h4>Faculty Coordinator</h4>
            <p>${name}</p>
        </div>
    `).join("");

    const studentsHTML = team.students.map(name => `
        <li>${name}</li>
    `).join("");

    document.getElementById("teamDetails").innerHTML = `
        <p class="small-title">DEPARTMENT TEAM</p>

        <h2 class="modal-title">${team.name}</h2>

        <p class="detail-description">${team.description}</p>

        <div class="modal-person-grid">
            <div class="modal-person">
                <h4>HOD</h4>
                <p>${team.hod}</p>
            </div>

            ${coordinatorHTML}
        </div>

        <div class="detail-info">
            <h3>Student Team Leader</h3>
            <p>${team.leader}</p>
        </div>

        <h3 class="sub-heading">Student Members</h3>

        <ul class="student-list">
            ${studentsHTML}
        </ul>
    `;

    document.getElementById("teamModal").classList.add("active");
}


// =====================================
// CLOSE TEAM MODAL
// =====================================

document.getElementById("closeTeamModal").onclick = function () {
    document.getElementById("teamModal").classList.remove("active");
};


// =====================================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// =====================================

document.getElementById("activityModal").addEventListener("click", function (event) {
    if (event.target === this) {
        this.classList.remove("active");
    }
});

document.getElementById("teamModal").addEventListener("click", function (event) {
    if (event.target === this) {
        this.classList.remove("active");
    }
});
