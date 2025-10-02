sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zmfgpocreate.zmfgpocreatemodule',
            componentId: 'ZMFG_MM_PO_FILE_CList',
            contextPath: '/ZMFG_MM_PO_FILE_C'
        },
        CustomPageDefinitions
    );
});