sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'zmfgpocreate/zmfgpocreatemodule/test/integration/FirstJourney',
		'zmfgpocreate/zmfgpocreatemodule/test/integration/pages/ZMFG_MM_PO_FILE_CList',
		'zmfgpocreate/zmfgpocreatemodule/test/integration/pages/ZMFG_MM_PO_FILE_CObjectPage',
		'zmfgpocreate/zmfgpocreatemodule/test/integration/pages/ZMFG_MM_PO_DATA_CObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZMFG_MM_PO_FILE_CList, ZMFG_MM_PO_FILE_CObjectPage, ZMFG_MM_PO_DATA_CObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            
            launchUrl: sap.ui.require.toUrl('zmfgpocreate/zmfgpocreatemodule') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZMFG_MM_PO_FILE_CList: ZMFG_MM_PO_FILE_CList,
					onTheZMFG_MM_PO_FILE_CObjectPage: ZMFG_MM_PO_FILE_CObjectPage,
					onTheZMFG_MM_PO_DATA_CObjectPage: ZMFG_MM_PO_DATA_CObjectPage
                }
            },
            opaJourney.run
        );
    }
);