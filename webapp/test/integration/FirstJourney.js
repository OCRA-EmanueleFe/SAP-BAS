sap.ui.define([
    "sap/ui/test/opaQunit"
], function (opaTest) {
    "use strict";

    var Journey = {
        run: function() {
            QUnit.module("First journey");

            opaTest("Start application", function (Given, When, Then) {
                Given.iStartMyApp();

                Then.onTheZMFG_MM_PO_FILE_CList.iSeeThisPage();

            });


            opaTest("Navigate to ObjectPage", function (Given, When, Then) {
                // Note: this test will fail if the ListReport page doesn't show any data
                
                When.onTheZMFG_MM_PO_FILE_CList.onFilterBar().iExecuteSearch();
                
                Then.onTheZMFG_MM_PO_FILE_CList.onTable().iCheckRows();

                When.onTheZMFG_MM_PO_FILE_CList.onTable().iPressRow(0);
                Then.onTheZMFG_MM_PO_FILE_CObjectPage.iSeeThisPage();

            });

            opaTest("Teardown", function (Given, When, Then) { 
                // Cleanup
                Given.iTearDownMyApp();
            });
        }
    }

    return Journey;
});