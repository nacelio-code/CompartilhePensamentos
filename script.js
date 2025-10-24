const mindForm = document.getElementById("mindForm");
const mindList = document.getElementById("mindList");
const feedback = document.getElementById("feedback");

let thoughts = JSON.parse(localStorage.getItem("thoughts")) || [];

// Exibe as mensagens salvas
thoughts.forEach(showThought);

mindForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const thought = document.getElementById("thought").value.trim();

  if (thought) {
    thoughts.unshift(thought);
    localStorage.setItem("thoughts", JSON.stringify(thoughts));
    showThought(thought);
    document.getElementById("thought").value = "";

    feedback.textContent = "✅ Sua mensagem foi compartilhada!";
    setTimeout(() => (feedback.textContent = ""), 2000);
  }
});

function showThought(text) {
  const li = document.createElement("li");
  li.textContent = "💭 " + text;
  mindList.prepend(li);
}
