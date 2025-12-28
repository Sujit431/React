const heading=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"parent"},
        React.createElement("h1",{},"i am heading1")
    )
)
console.log(heading);
const root=DOMRect.createRoot(document.getElementById("root"));
root.render(heading);
// render method take the  react element or object and convert it into corrspomding html page that the browser can understand and then put into the dom
