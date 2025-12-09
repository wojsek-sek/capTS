import JourneyRunner from "sap/fe/test/JourneyRunner";
import SuppliersList from "./SuppliersList";
import SuppliersObjectPage from "./SuppliersObjectPage";
import AssessmentsObjectPage from "./AssessmentsObjectPage";

// Tworzymy instancję runnera
const runner = new JourneyRunner({
    // Obliczamy URL startowy. 
    // TypeScript powinien rozpoznać globalny obiekt 'sap' dzięki @sapui5/types.
    // Jeśli nie, można dodać rzutowanie: (sap as any).ui.require.toUrl(...)
    launchUrl: sap.ui.require.toUrl('supprisk/projectts') + '/test/flp.html#app-preview',
    
    pages: {
        onTheSuppliersList: SuppliersList,
        onTheSuppliersObjectPage: SuppliersObjectPage,
        onTheAssessmentsObjectPage: AssessmentsObjectPage
    },
    async: true
});

export default runner;

