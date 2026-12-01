fetch("project.json")
    .then(response => response.json())
    .then(project => {
        document.querySelector("#potw-title").textContent = project.title;
        document.querySelector("#potw-image").src = project.image;
        document.querySelector("#potw-description").textContent = project.description;
        document.querySelector("#potw-builder").textContent = project.builder;
        document.querySelector("potw-link").href = project.link
    })
    .catch(error => console.error("Could not load project:", error))