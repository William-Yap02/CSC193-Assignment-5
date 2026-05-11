const btn = document.querySelector("button");

function makeBigger() {
  alert("Hello, world!");
  document.getElementById("textArea").style.fontSize = "24pt";
}

function applyStyles() {
  const textArea = document.getElementById("textArea");
  const fancy = document.getElementById("FancyShmancy");

  if (fancy.checked) {
    alert("FancyShmancy selected!");
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function mooText() {
  const textArea = document.getElementById("textArea");
  let text = textArea.value.toUpperCase();

  let sentences = text.split(".");
  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].trim() + "-MOO";
  }

  textArea.value = sentences.join(".");
}
