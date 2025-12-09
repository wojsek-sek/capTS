import ObjectPage from "sap/fe/test/ObjectPage";


    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    export default new ObjectPage(
        {
            appId: 'supprisk.projectts',
            componentId: 'SuppliersObjectPage',
            entitySet: 'Suppliers',
            contextPath: '/Suppliers'
        },
        CustomPageDefinitions
    );
