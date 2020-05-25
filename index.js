document.querySelector("button").onclick = function(e) {
  e.preventDefault()
  console.log("click")
  document.querySelector("#loading").style.display = "none"
}