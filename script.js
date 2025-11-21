// DATA FOR 2020–2025
const districtData = {
    "Bengaluru Urban": [
        { year: 2020, dc: "J Manjunath", police: "Bhaskar Rao", admin: "TM Vijay Bhaskar" },
        { year: 2021, dc: "J Manjunath", police: "Kamal Pant", admin: "P Ravikumar" },
        { year: 2022, dc: "K Srinivas", police: "Pratap Reddy", admin: "Vandita Sharma" },
        { year: 2023, dc: "Dayananda KA", police: "B Dayananda", admin: "Vandita Sharma" },
        { year: 2024, dc: "Dayananda KA", police: "B Dayananda", admin: "TBD" },
        { year: 2025, dc: "TBD", police: "TBD", admin: "TBD" }
    ],

    "Chitradurga": [
        { year: 2020, dc: "R Vinoth Priya", police: "K Parashuram", admin: "Shivashankar" },
        { year: 2021, dc: "R Vinoth Priya", police: "K Parashuram", admin: "Shivashankar" },
        { year: 2022, dc: "Divya Prabhu", police: "Dinesh Kumar", admin: "Harsha Gupta" },
        { year: 2023, dc: "Divya Prabhu", police: "Dinesh Kumar", admin: "Harsha Gupta" },
        { year: 2024, dc: "TBD", police: "TBD", admin: "TBD" },
        { year: 2025, dc: "TBD", police: "TBD", admin: "TBD" }
    ],

    "Davanagere": [
        { year: 2020, dc: "Mahesh", police: "Ravi Kumar", admin: "Rajanna" },
        { year: 2021, dc: "Mahesh", police: "Ravi Kumar", admin: "Rajanna" },
        { year: 2022, dc: "Vishwanath", police: "Sudhakar", admin: "Narayan" },
        { year: 2023, dc: "Vishwanath", police: "Sudhakar", admin: "Narayan" },
        { year: 2024, dc: "TBD", police: "TBD", admin: "TBD" },
        { year: 2025, dc: "TBD", police: "TBD", admin: "TBD" }
    ]
};

// FUNCTIONS

function showDistrict(name) {
    document.querySelector(".district-list").classList.add("hidden");
    document.getElementById("details").classList.remove("hidden");

    document.getElementById("district-title").innerText = name;

    const tbody = document.getElementById("details-body");
    tbody.innerHTML = ""; // clear previous

    districtData[name].forEach(row => {
        tbody.innerHTML += `
            <tr>
                <td>${row.year}</td>
                <td>${row.dc}</td>
                <td>${row.police}</td>
                <td>${row.admin}</td>
            </tr>
        `;
    });
}

function goBack() {
    document.querySelector(".district-list").classList.remove("hidden");
    document.getElementById("details").classList.add("hidden");
}
