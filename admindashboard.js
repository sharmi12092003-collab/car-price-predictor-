
// DATE & TIME

function updateDateTime(){

    const now = new Date();

    document.getElementById("dateTime").innerText =
    now.toLocaleString();

}

setInterval(updateDateTime,1000);
updateDateTime();


// SIDEBAR NAVIGATION

function showSection(sectionId, element){

    document.querySelectorAll(".page-section")
    .forEach(section=>{
        section.classList.remove("active-section");
    });

    document.getElementById(sectionId)
    .classList.add("active-section");

    document.querySelectorAll(".menu li")
    .forEach(item=>{
        item.classList.remove("active");
    });

    element.classList.add("active");
}


// CHART

const ctx =
document.getElementById("accuracyChart");

if(ctx){

new Chart(ctx,{
    type:"doughnut",
    data:{
        labels:["Accurate","Error"],
        datasets:[{
            data:[95,5]
        }]
    }
});

}


// SAMPLE HISTORY DATA

const historyTable =
document.getElementById("historyTable");

if(historyTable){

historyTable.innerHTML = `
<tr>
<td>Hyundai Creta</td>
<td>2020</td>
<td>₹6,40,000</td>
<td>Good</td>
</tr>

<tr>
<td>Honda City</td>
<td>2019</td>
<td>₹5,90,000</td>
<td>Excellent</td>
</tr>
`;

}


// SAVED CARS

const savedCars =
document.getElementById("savedCarsContainer");

if(savedCars){

savedCars.innerHTML = `
<div class="saved-card">
<h3>Hyundai Creta</h3>
<p>₹6,40,000</p>
</div>

<div class="saved-card">
<h3>Honda City</h3>
<p>₹5,90,000</p>
</div>
`;

}


// ACTIVITY

const activity =
document.getElementById("activityFeed");

if(activity){

activity.innerHTML = `
<div class="activity-item">
Prediction completed for Hyundai Creta
</div>

<div class="activity-item">
Analytics updated successfully
</div>
`;

}


// INSIGHTS

const insights =
document.getElementById("insightsList");

if(insights){

insights.innerHTML = `
<li>Average resale value increased by 8%</li>
<li>Hyundai cars have highest prediction accuracy</li>
<li>Most searched segment: SUV</li>
`;

}


// BUTTONS

function refreshDashboard(){
    location.reload();
}

function exportData(){
    alert("Export Feature Coming Soon");
}

function logout(){

    if(confirm("Logout from dashboard?")){
        window.location.href="home.html";
    }

}
