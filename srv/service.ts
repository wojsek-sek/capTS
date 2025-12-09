import cds, { Request } from '@sap/cds';
import { Assessments, Suppliers } from '../@types/RiskService';

interface RiskReport {
    supplierName: string;
    calculatedRisk: number;
}

export default class RiskService extends cds.ApplicationService {
    async init() {
        
        // 1. Logika Custom: Po dodaniu lub zmianie oceny
        this.after(['CREATE', 'UPDATE'], Assessments, async (data: any, req: Request) => {
            const assessment = Array.isArray(data) ? data[0] : data;
            console.log('Assessment updated for:', assessment.ID);
            // Tutaj w przyszłości można dodać automatyczne wywołanie recalculateRisk
        });

        // 2. Custom Action Implementation - Ręczne przeliczanie ryzyka
        this.on('recalculateRisk', async (req) => {
            const { supplierID } = req.data as { supplierID: string };
            const tx = cds.tx(req);

            // Pobieramy oceny dla danego dostawcy
            const assessments = await tx.run(
                SELECT.from(Assessments).where({ supplier_ID: supplierID })
            ) as any[]; 

            if (!assessments || assessments.length === 0) {
                return req.error(404, 'Brak ocen dla tego dostawcy.');
            }

            // Algorytm obliczania średniej
            let totalScore = 0;
            assessments.forEach((a: any) => {
                const qualityPts = (a.qualityRating - 1) * 25; 
                const deliveryPts = (a.deliveryRating - 1) * 25;
                totalScore += (qualityPts + deliveryPts) / 2;
            });

            const avgRiskScore = Math.round(totalScore / assessments.length);
            
            // Ustalanie koloru (Criticality)
            let criticality = 3; 
            if (avgRiskScore < 50) criticality = 1;
            else if (avgRiskScore < 80) criticality = 2;

            // Aktualizacja dostawcy
            await tx.run(
                UPDATE(Suppliers)
                .set({ riskScore: avgRiskScore, riskCriticality: criticality })
                .where({ ID: supplierID })
            );

            return {
                supplierName: "Zaktualizowano",
                calculatedRisk: avgRiskScore
            };
        });

        // 3. Walidacja przed zapisem
        this.before('SAVE', Suppliers, (req) => {
            const data = req.data as any;
            if (data.riskScore && (data.riskScore < 0 || data.riskScore > 100)) {
                req.error(400, 'Risk Score musi być w przedziale 0-100');
            }
        });

        await super.init();
    }
}