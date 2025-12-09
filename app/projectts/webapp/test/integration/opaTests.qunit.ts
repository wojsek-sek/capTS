// Konfiguracja shimów dla bibliotek testowych
sap.ui.loader.config({
    shim: {
        "sap/ui/qunit/qunit-junit": {
            deps: ["sap/ui/thirdparty/qunit-2"]
        },
        "sap/ui/qunit/qunit-coverage": {
            deps: ["sap/ui/thirdparty/qunit-2"]
        },
        "sap/ui/thirdparty/sinon-qunit": {
            deps: ["sap/ui/thirdparty/qunit-2", "sap/ui/thirdparty/sinon"]
        },
        "sap/ui/qunit/sinon-qunit-bridge": {
            deps: ["sap/ui/thirdparty/qunit-2", "sap/ui/thirdparty/sinon-4"]
        }
    }
} as any);

// Wyłączamy autostart QUnit (konfiguracja globalna)
// Rzutujemy window na 'any', aby uniknąć błędów TypeScript
(window as any).QUnit = Object.assign({}, (window as any).QUnit, { config: { autostart: false } });

sap.ui.require(
    [
        "sap/ui/thirdparty/qunit-2",
        "sap/ui/qunit/qunit-junit",
        "sap/ui/qunit/qunit-coverage",
        "./FirstJourney" // Ładujemy nasz scenariusz testowy (ścieżka relatywna)
    ],
    function (QUnit: any) {
        "use strict";
        // Uruchamiamy testy po załadowaniu wszystkich zależności
        QUnit.start();
    }
);