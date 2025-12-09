/**
 * Entry point for the test suite.
 * This file will be transpiled to JS by the ui5-tooling-transpile-middleware.
 */
export {}; // To sprawia, że plik jest traktowany jako moduł TS (ważne dla izolacji zmiennych)

// Rzutujemy window na 'any', aby móc przypisać niestandardową właściwość 'suite'
// bez konieczności globalnego modyfikowania interfejsów.
(window as any).suite = function () {
    "use strict";

    // eslint-disable-next-line
    // Rzutujemy parent na 'any', ponieważ 'jsUnitTestSuite' to funkcja wstrzykiwana 
    // przez runnera testów UI5, której nie ma w standardowym typie Window.
    const oSuite = new (parent as any).jsUnitTestSuite();
    
    // Obliczamy ścieżkę względem obecnej lokalizacji
    const sContextPath = location.pathname.substring(0, location.pathname.lastIndexOf('/') + 1);
    
    // Dodajemy stronę z testami OPA5
    oSuite.addTestPage(sContextPath + 'integration/opaTests.qunit.html');

    return oSuite;
};