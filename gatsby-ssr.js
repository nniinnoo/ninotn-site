const React = require("react");

// Run before the first paint, including on articles that skip Layout.
exports.onRenderBody = ({ setPreBodyComponents }) => {
  setPreBodyComponents([
    React.createElement("script", {
      key: "initial-theme",
      dangerouslySetInnerHTML: {
        __html: `(function () {
          var theme = "light";
          try {
            if (localStorage.getItem("theme") === "dark") theme = "dark";
          } catch (error) {}
          document.body.classList.add(theme);
        })();`,
      },
    }),
  ]);
};
