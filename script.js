console.log("script.js is running")
fetch("project.json")
    .then(reponse => {
        if (!reponse.ok) throw new Error("project.json not found");
        return reponse.json()
    })
    .then(project => {
        const find = selector => document.querySelector(selector);

        find("#potw-title").textContent = project.title;
        find("#potw-builder").textContent = "Built by " + project.builder
        find("#potw-description").textContent = project.description

        const image = find("#potw-image")
        image.src = project.image;
        image.alt = "Screenshot of " + project.title;

        const link = find("#potw-link");
        if (project.link) {
            link.href = project.link;
            link.target = "_blank";
            link.rel = "noopener"
        } else {
            link.remove();
        }
    })
    .catch(error => {
        console.error("Could not load the project of the week:", error);
        document.querySelector("#potw-title").textContent = "Project of the week coming soon";
    });