const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const demoButton = document.getElementById("demoButton");
const demoText = document.getElementById("demoText");
const themeButton = document.getElementById("themeButton");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً بك! نتمنى لك قراءة ممتعة ومفيدة.";
});

demoButton.addEventListener("click", function () {
  if (demoText.textContent === "مرحباً بك في موقعي") {
    demoText.textContent = "أهلاً بك! تم تنفيذ الأمر بنجاح.";
  } else {
    demoText.textContent = "مرحباً بك في موقعي";
  }
});

