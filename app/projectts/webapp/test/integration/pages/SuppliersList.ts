import ListReport from 'sap/fe/test/ListReport';


    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    export default new ListReport(
        {
            appId: 'supprisk.projectts',
            componentId: 'SuppliersList',
            entitySet: 'Suppliers',
            contextPath: '/Suppliers'
        },
        CustomPageDefinitions
    );