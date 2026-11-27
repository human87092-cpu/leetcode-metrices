document.addEventListener("DOMContentLoaded", function() {
    const SearchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");

    const cardStatsContainer = document.querySelector(".stats-card");

    function validateUsername(username) {
        if(username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        const ismatching = regex.test(username);
        if(!ismatching) {
            alert("Invalid username");
        }
        return ismatching;
    }
    async function fetchUserDetails(username) {
        const url = `https://leetcode-stats-api.vercel.app/${username}`;
        try {
            SearchButton.textContent = "Searching...";
            SearchButton.disabled = true;
            const response = await fetch(url);
            if(!response.ok) {
                throw new Error("unable to fetch the user details");
            }
            const parsedData = await response.json();
            console.log("Loggig data: ",parsedData);
            displayUserData(parsedData);
        }
        catch(error) {
            statsContainer.innerHTML =`<p>No data found</p>`;
        }
        finally {
            SearchButton.textContent = "Search";
            SearchButton.disabled = false;

        }
    }
     function updateProgress(solved, total, label, circle) {
        const progressDegree = total > 0 ? (solved / total) * 100 : 0;

        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(parsedData) {
        const totalEasyQues = parsedData.totalEasy;
        const totalMediumQues = parsedData.totalMedium;
        const totalHardQues = parsedData.totalHard;

        const solvedTotalEasyQues = parsedData.easySolved;
        const solvedTotalMediumQues = parsedData.mediumSolved;
        const solvedTotalHardQues = parsedData.hardSolved;

        updateProgress(
            solvedTotalEasyQues,
            totalEasyQues,
            easyLabel,
            easyProgressCircle
        );

        updateProgress(
            solvedTotalMediumQues,
            totalMediumQues,
            mediumLabel,
            mediumProgressCircle
        );

        updateProgress(
            solvedTotalHardQues,
            totalHardQues,
            hardLabel,
            hardProgressCircle
        );
        const cardsData = [
            {label: "Overall Submissions", value: parsedData.totalSubmissions[0].submissions},
            {label: "Overall Easy Submissions", value: parsedData.totalSubmissions[1].submissions},
            {label: "Overall Medium Submissions", value: parsedData.totalSubmissions[2].submissions},
            {label: "Overall Hard Submissions", value: parsedData.totalSubmissions[3].submissions},
        ];
        console.log("card ka data:", cardsData);
        cardStatsContainer.innerHTML = cardsData.map(
            data => 
                  `<div class="card">
                  <h4>${data.label}</h4>
                  <p>${data.value}</p>
                  </div>`         
        ).join("")
    }

        
          

    SearchButton.addEventListener('click', function() {
        const username = usernameInput.value;
        console.log("username: ",username);
        if(validateUsername(username)) {
            fetchUserDetails(username);
        }
    })
    
})