
const jobs = [
    {
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "Chennai",
        salary: "₹3 - 5 LPA",
        type: "Full Time",
        category: "IT",
        email: "careers@example.com"
    },
    {
        title: "Python Developer",
        company: "CodeTech",
        location: "Coimbatore",
        salary: "₹4 - 6 LPA",
        type: "Full Time",
        category: "IT",
        email: "careers@example.com"
    },
    {
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "Bangalore",
        salary: "₹3 - 4 LPA",
        type: "Internship",
        category: "Design",
        email: "careers@example.com"
    },
    {
        title: "Digital Marketing Executive",
        company: "MarketPro",
        location: "Chennai",
        salary: "₹2 - 4 LPA",
        type: "Full Time",
        category: "Marketing",
        email: "careers@example.com"
    },
    {
        title: "Business Analyst",
        company: "Global Business",
        location: "Hyderabad",
        salary: "₹4 - 6 LPA",
        type: "Full Time",
        category: "Business",
        email: "careers@example.com"
    },
    {
        title: "Web Development Intern",
        company: "WebWorks",
        location: "Remote",
        salary: "₹10,000/month",
        type: "Internship",
        category: "IT",
        email: "careers@example.com"
    }
];

const jobContainer = document.getElementById("jobContainer");
const noResults = document.getElementById("noResults");

function displayJobs(jobList) {
    jobContainer.innerHTML = "";

    if (jobList.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    jobList.forEach((job) => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>
            <div class="job-info">
                <p>📍 ${job.location}</p>
                <p>💰 ${job.salary}</p>
                <p>💼 ${job.type}</p>
            </div>
            <span class="category">${job.category}</span>
            <button class="apply-btn">Apply Now</button>
        `;

        card.querySelector(".apply-btn").addEventListener("click", () => {
            const subject = encodeURIComponent(`Application for ${job.title}`);
            window.location.href =
                `mailto:${job.email}?subject=${subject}`;
        });

        jobContainer.appendChild(card);
    });
}

function filterJobs() {
    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const categoryValue = document
        .getElementById("categoryFilter")
        .value;

    const filteredJobs = jobs.filter((job) => {
        const matchesSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.company.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            job.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    displayJobs(filteredJobs);
}

document.getElementById("searchInput").addEventListener("input", filterJobs);
document.getElementById("categoryFilter").addEventListener("change", filterJobs);

document.getElementById("year").textContent = new Date().getFullYear();

displayJobs(jobs);
