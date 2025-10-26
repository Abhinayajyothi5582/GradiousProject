// Run the code in iframe
function runCode() {
  const html = document.getElementById("htmlCode").value;
  const css = "<style>" + document.getElementById("cssCode").value + "</style>";
  const js = "<script>" + document.getElementById("jsCode").value + "<\/script>";

  const doc = document.getElementById("output").contentWindow.document;
  doc.open();
  doc.write(html + css + js);
  doc.close();
}

// Save snippet to backend
async function saveSnippet() {
  const html = document.getElementById("htmlCode").value;
  const css = document.getElementById("cssCode").value;
  const js = document.getElementById("jsCode").value;

  const res = await fetch("http://localhost:5000/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ html, css, js })
  });

  const data = await res.json();
  alert(data.message);
}

// Fetch all saved snippets
async function showSnippets() {
  const res = await fetch("http://localhost:5000/snippets");
  const snippets = await res.json();

  const list = document.getElementById("snippetList");
  list.innerHTML = "<h3>Saved Snippets</h3>";
  snippets.forEach(s => {
    list.innerHTML += <pre>${s.html}\n${s.css}\n${s.js}</pre><hr/>;
  });
}