sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zmfgpocreate.zmfgpocreatemodule',
            componentId: 'ZMFG_MM_PO_DATA_CObjectPage',
            contextPath: '/ZMFG_MM_PO_FILE_C/_data'
        },
        CustomPageDefinitions
    );
});