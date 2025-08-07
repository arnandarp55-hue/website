let globalData = [];

fetch("pengiriman_1109_dengan_kurir.json")
  .then((response) => response.json())
  .then((data) => {
    globalData = data;
    filterData(); // tampilkan semua data awal
  })
  .catch((error) => {
    console.error("Gagal memuat data:", error);
    document.querySelector("#pengirimanTable tbody").innerHTML = "<tr><td colspan='7'>Gagal memuat data.</td></tr>";
  });

function filterData() {
  const selectedOrigin = document.getElementById("origin").value;
  const selectedStatus = document.getElementById("status").value;

  let filteredData = globalData;

  if (selectedOrigin) {
    filteredData = filteredData.filter(item => item.origin === selectedOrigin);
  }

  if (selectedStatus) {
    filteredData = filteredData.filter(item => item.status === selectedStatus);
  }

  renderTable(filteredData);
}

function renderTable(data) {
  const tbody = document.querySelector("#pengirimanTable tbody");
  tbody.innerHTML = "";

  data.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.tracking_number}</td>
      <td>${item.origin}</td>
      <td>${item.destination}</td>
      <td>${item.status}</td>
      <td>${item.estimated_delivery?.split("T")[0] || "-"}</td>
      <td>${item.delivery_date?.split("T")[0] || "-"}</td>
      <td>${item.courier?.name || "-"}</td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById("summary").innerHTML = `
    <strong>Total Data:</strong> ${data.length}<br>
    <strong>Terkirim:</strong> ${data.filter(d => d.status === "Terkirim").length} |
    <strong>Tertunda:</strong> ${data.filter(d => d.status === "Tertunda").length} |
    <strong>Gagal:</strong> ${data.filter(d => d.status === "Gagal").length}
  `;
}
