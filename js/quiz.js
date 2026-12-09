
var bonnes = [0, 1, 2, 1, 2, 2, 1, 2, 0, 0, 1, 2];

var textes = [
  "HyperText Markup Language",
  "&lt;nav&gt;",
  "&lt;img&gt;",
  "alt",
  "&lt;link&gt;",
  "color",
  "#titre",
  "padding",
  "let",
  "document.getElementById()",
  "onclick",
  "&lt;footer&gt;"
];


function valider() {
  var score = 0;
  var correction = "<h3>Correction</h3><ol>";

  for (var i = 0; i < 12; i++) {
    var choix = document.getElementsByName("q" + i);
    var reponse = -1; 

    
    for (var j = 0; j < choix.length; j++) {
      if (choix[j].checked) {
        reponse = j;
      }
    }

    
    if (reponse == bonnes[i]) {
      score = score + 1;
      correction += "<li class='juste'>Question " + (i + 1) + " : " + textes[i] + " ✔</li>";
    } else if (reponse == -1) {
      correction += "<li class='faux'>Question " + (i + 1) + " : " + textes[i] + " (sans réponse)</li>";
    } else {
      correction += "<li class='faux'>Question " + (i + 1) + " : " + textes[i] + " ✘</li>";
    }
  }

  correction += "</ol>";

  
  var note20 = (score / 12 * 20).toFixed(1);

  var zone = document.getElementById("resultat");
  zone.innerHTML = "<p class='note'>Votre note : " + score + " / 12 (" + note20 + " / 20)</p>" + correction;
  zone.style.display = "block";
}

function recommencer() {
  var zone = document.getElementById("resultat");
  zone.innerHTML = "";
  zone.style.display = "none";
}
if (window.location.hostname.includes("github.io")) {
    document.querySelectorAll(".github-hidden").forEach(image => {
        image.style.display = "none";
    });
}