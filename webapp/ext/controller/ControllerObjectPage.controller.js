sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
    'use strict';

    return ControllerExtension.extend('zmfgpocreate.zmfgpocreatemodule.ext.controller.ControllerObjectPage', {
        // questa sezione permette di estendere i lifecycle hooks o gli hook di Fiori Elements
        override: {
            /**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf zmfgpocreate.zmfgpocreatemodule.ext.controller.ControllerObjectPage
             */
            onInit: function () {
				console.log("ciao");
                // Accesso all'API di estensione Fiori Elements
                var oModel = this.base.getExtensionAPI().getModel();
            },

            onAfterRendering: function () {
								console.log("ciao");

                // 🔍 Recupera la view corrente
                var oView = this.base.getView();

                // Prova a individuare la tabella principale
                var oTable = oView.byId("fe::table::ZMFG_MM_PO_FILE_CObjectPage::LineItem-innerTable");

                if (oTable) {
                    console.log("✅ Tabella trovata:", oTable);
                    // 🔥 Disattiva il pulsante “Di più” (growing)
                    oTable.setGrowing(false);
                } else {
                    console.warn("⚠️ Tabella non trovata nella Object Page.");
                }
            }
        }
    });
});
