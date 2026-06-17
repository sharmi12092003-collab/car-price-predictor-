async function clearHistory() {

    const confirmDelete = confirm(
        "Are you sure you want to clear all history?"
    );

    if(!confirmDelete) return;

    try{

        const response = await fetch(
            "http://127.0.0.1:5000/clear",
            {
                method:"POST"
            }
        );

        const data = await response.json();

        alert(data.message);

    }
    catch(error){

        alert("Error clearing history");

        console.log(error);

    }

}

function refreshData(){

    location.reload();

}

async function checkServer(){

    try{

        const response = await fetch(
            "http://127.0.0.1:5000/"
        );

        if(response.ok){

            document.getElementById("statusText")
            .innerHTML =
            "🟢 Server Running Successfully";

        }
        else{

            document.getElementById("statusText")
            .innerHTML =
            "🔴 Server Offline";

        }

    }
    catch{

        document.getElementById("statusText")
        .innerHTML =
        "🔴 Server Offline";

    }

}

checkServer();