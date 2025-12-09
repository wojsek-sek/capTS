using { sap.ui.riskmanagement as my } from '../db/schema';

@path: 'service/risk'
service RiskService {
    @odata.draft.enabled
    entity Suppliers as projection on my.Suppliers;

    entity Assessments as projection on my.Assessments;

    type RiskReport {
        supplierName: String;
        calculatedRisk: Integer;
    }
    
    action recalculateRisk(supplierID: UUID) returns RiskReport;
}