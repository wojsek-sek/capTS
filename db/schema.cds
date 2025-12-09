namespace sap.ui.riskmanagement;
using { managed, cuid } from '@sap/cds/common';

entity Suppliers : managed, cuid {
    key ID : UUID;
    name : String(100);
    country : String(3);
    email : String;
    phone : String;
    
    // Pola wyliczane przez backend
    riskScore : Integer default 0; 
    riskCriticality : Integer default 3; // 1: Red, 2: Yellow, 3: Green
    
    assessments : Composition of many Assessments on assessments.supplier = $self;
}

entity Assessments : managed, cuid {
    key ID : UUID;
    qualityRating : Integer; 
    deliveryRating : Integer; 
    comment : String;
    supplier : Association to Suppliers;
}