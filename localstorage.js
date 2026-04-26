function saveProject(data){
  localStorage.setItem("project", JSON.stringify(data));
}

function loadProject(){
  return JSON.parse(localStorage.getItem("project") || "[]");
}