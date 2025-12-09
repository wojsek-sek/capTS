import opaTest from "sap/ui/test/opaQunit"; 
import JourneyRunner from "./pages/JourneyRunner";

const journey = function () {
    QUnit.module("First journey");

    opaTest("Start application", function (Given: any, When: any, Then: any) {
        Given.iStartMyApp();

        Then.onTheSuppliersList.iSeeThisPage();
    });

    opaTest("Navigate to ObjectPage", function (Given: any, When: any, Then: any) {
        // Note: this test will fail if the ListReport page doesn't show any data
        
        When.onTheSuppliersList.onFilterBar().iExecuteSearch();
        
        Then.onTheSuppliersList.onTable().iCheckRows();

        When.onTheSuppliersList.onTable().iPressRow(0);
        Then.onTheSuppliersObjectPage.iSeeThisPage();
    });

    opaTest("Teardown", function (Given: any, When: any, Then: any) { 
        // Cleanup
        Given.iTearDownMyApp();
    });
};

JourneyRunner.run([journey]);

