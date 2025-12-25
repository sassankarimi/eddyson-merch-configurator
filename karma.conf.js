/*
 * Karma-Konfiguration für das Projekt. Diese Datei legt fest, wie Tests
 * ausgeführt werden, welche Browser verwendet werden und wie Testberichte
 * generiert werden. Sie basiert auf den Standardeinstellungen des Angular CLI.
 */
module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine", "@angular-devkit/build-angular"],
    plugins: [
      require("karma-jasmine"),
      require("karma-chrome-launcher"),
      require("karma-jasmine-html-reporter"),
      require("karma-coverage"),
      require("@angular-devkit/build-angular/plugins/karma"),
    ],
    client: {
      jasmine: {
        // Jasmine Config goes here
      },
      clearContext: false, // lässt die Jasmine Spec Runner Ausgabe sichtbar
    },
    coverageReporter: {
      dir: require("path").join(__dirname, "./coverage"),
      subdir: ".",
      reporters: [{ type: "html" }, { type: "text-summary" }],
    },
    reporters: ["progress", "kjhtml"],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ["Chrome", "ChromeHeadless"],
    singleRun: false,
    restartOnFileChange: true,
  });
};
