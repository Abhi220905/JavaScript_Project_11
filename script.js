fetch("https://api.rootnet.in/covid19-in/stats/latest")
  .then((response) => response.json())
  .then((data) => {
    const stats = data.data.regional;
    const summary = data.data.summary;
    const tableBody = document.getElementById("covid-stats");
    const summaryCards = document.getElementById("summary-cards");

    // Show summary cards
    summaryCards.innerHTML = `
            <div class="col-md-4 mb-3">
              <div class="card border-primary shadow-sm">
                <div class="card-body text-center">
                  <h5 class="card-title text-primary">Total Confirmed</h5>
                  <p class="h4">${summary.total}</p>
                </div>
              </div>
            </div>
            <div class="col-md-4 mb-3">
              <div class="card border-success shadow-sm">
                <div class="card-body text-center">
                  <h5 class="card-title text-success">Recovered</h5>
                  <p class="h4">${summary.discharged}</p>
                </div>
              </div>
            </div>
            <div class="col-md-4 mb-3">
              <div class="card border-danger shadow-sm">
                <div class="card-body text-center">
                  <h5 class="card-title text-danger">Deaths</h5>
                  <p class="h4">${summary.deaths}</p>
                </div>
              </div>
            </div>
    `;

    // Clear loading row
    tableBody.innerHTML = "";

    // Add state-wise data
    stats.forEach((state, index) => {
      const row = `
      <tr class="text-center" >
                <td>${index + 1}</td>
                <td class="text-start">${state.loc}</td>
                <td>${state.totalConfirmed}</td>
                <td>${state.discharged}</td>
                <td>${state.deaths}</td>
      </tr>
      `;
      tableBody.innerHTML += row;
    });
  })

  .catch((error) => {
    console.error("Error fetching data:", error);
    const tableBody = document.getElementById("covid-stats");
    tableBody.innerHTML =`
      <tr>
        <td colspan="5" class="text-center text-danger p-4">
          ❌ Error loading data. Please try again later.
        </td>
        </tr> `;
  });