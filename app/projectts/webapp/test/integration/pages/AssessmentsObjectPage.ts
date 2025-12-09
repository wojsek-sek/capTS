import ObjectPage from 'sap/fe/test/ObjectPage';

const CustomPageDefinitions = {
    actions: {},
    assertions: {}
};

export default new ObjectPage(
    {
        appId: 'supprisk.projectts',
        componentId: 'AssessmentsObjectPage',
        entitySet: 'Assessments',
        contextPath: '/Suppliers/assessments'
    },
    CustomPageDefinitions
);