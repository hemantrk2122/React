// const heading = React.createElement(
//   'h1',{},"Hello from React!");

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", { key: "1" }, "Hello from h1 tag!"),
    React.createElement("h2", { key: "2" }, "Hello from h2 tag!"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { key: "1" }, "Hello from h1 tag!"),
    React.createElement("h2", { key: "2" }, "Hello from h2 tag!"),
  ]),
]);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
