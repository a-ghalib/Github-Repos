let theInput = document.querySelector(".get-repos input");
let getButton = document.querySelector(".get-button");
let reposData = document.querySelector(".show-data");
window.onload = function () {
  theInput.focus();
};
getButton.onclick = function () {
  getRepos();
};
function getRepos() {
  if (theInput.value == "") {
    reposData.innerHTML = "<span>Please write Github Username</span>";
  } else {
    fetch(`https://api.github.com/users/${theInput.value}/repos`)
      .then((repos) => repos.json())
      .then((repositories) => {
        reposData.innerHTML = "";
        // Loop
        repositories.forEach((repo) => {
          let mainDeiv = document.createElement("div");
          let repoNme = document.createTextNode(repo.name);
          mainDeiv.appendChild(repoNme);
          let theUrl = document.createElement("a");
          let theUrlText = document.createTextNode("Visit");
          theUrl.appendChild(theUrlText);
          theUrl.href = `https://github.com/${theInput.value}/${repo.name}`;
          theUrl.setAttribute("target", "_blank");
          mainDeiv.appendChild(theUrl);
          let starsSpan = document.createElement("span");
          let starsText = document.createTextNode(
            `Starts ${repo.stargazers_count}`
          );
          starsSpan.appendChild(starsText);
          mainDeiv.appendChild(starsSpan);
          mainDeiv.className = "repo-box";
          reposData.appendChild(mainDeiv);
        });
      });
  }
}
