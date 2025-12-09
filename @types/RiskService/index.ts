// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './..';
import * as __ from './../_';

export default class {
  declare static readonly recalculateRisk: typeof recalculateRisk;
}

export function _SupplierAspect<TBase extends new (...args: any[]) => object>(Base: TBase) {
  return class Supplier extends Base {
    declare createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    declare createdBy?: _.User | null
    declare modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    declare modifiedBy?: _.User | null
    declare ID?: __.Key<string>
    declare name?: string | null
    declare country?: string | null
    declare email?: string | null
    declare phone?: string | null
    declare riskScore?: number | null
    declare riskCriticality?: number | null
    declare assessments?: __.Composition.of.many<Assessments>
    static readonly kind: 'entity' | 'type' | 'aspect' = 'entity';
    declare static readonly keys: __.KeysOf<Supplier>;
    declare static readonly elements: __.ElementsOf<Supplier>;
    declare static readonly actions: globalThis.Record<never, never>;
  };
}
export class Supplier extends _SupplierAspect(__.Entity) {static drafts: __.DraftOf<Supplier>}
Object.defineProperty(Supplier, 'name', { value: 'RiskService.Suppliers' })
Object.defineProperty(Supplier, 'is_singular', { value: true })
export class Suppliers extends Array<Supplier> {static drafts: __.DraftsOf<Supplier>
$count?: number}
Object.defineProperty(Suppliers, 'name', { value: 'RiskService.Suppliers' })

export function _AssessmentAspect<TBase extends new (...args: any[]) => object>(Base: TBase) {
  return class Assessment extends Base {
    declare createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    declare createdBy?: _.User | null
    declare modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    declare modifiedBy?: _.User | null
    declare ID?: __.Key<string>
    declare qualityRating?: number | null
    declare deliveryRating?: number | null
    declare comment?: string | null
    declare supplier?: __.Association.to<Supplier> | null
    declare supplier_ID?: string | null
    static readonly kind: 'entity' | 'type' | 'aspect' = 'entity';
    declare static readonly keys: __.KeysOf<Assessment>;
    declare static readonly elements: __.ElementsOf<Assessment>;
    declare static readonly actions: globalThis.Record<never, never>;
  };
}
export class Assessment extends _AssessmentAspect(__.Entity) {static drafts: __.DraftOf<Assessment>}
Object.defineProperty(Assessment, 'name', { value: 'RiskService.Assessments' })
Object.defineProperty(Assessment, 'is_singular', { value: true })
export class Assessments extends Array<Assessment> {static drafts: __.DraftsOf<Assessment>
$count?: number}
Object.defineProperty(Assessments, 'name', { value: 'RiskService.Assessments' })

export function _RiskReportAspect<TBase extends new (...args: any[]) => object>(Base: TBase) {
  return class RiskReport extends Base {
    declare supplierName?: string | null
    declare calculatedRisk?: number | null
    static readonly kind: 'entity' | 'type' | 'aspect' = 'type';
    declare static readonly keys: __.KeysOf<RiskReport>;
    declare static readonly elements: __.ElementsOf<RiskReport>;
    declare static readonly actions: globalThis.Record<never, never>;
  };
}
export class RiskReport extends _RiskReportAspect(__.Entity) {}
Object.defineProperty(RiskReport, 'name', { value: 'RiskService.RiskReport' })
Object.defineProperty(RiskReport, 'is_singular', { value: true })


export declare const recalculateRisk:  {
  // positional
  (supplierID: string | null): globalThis.Promise<RiskReport | null> | RiskReport | null
  // named
  ({supplierID}: {supplierID?: string | null}): globalThis.Promise<RiskReport | null> | RiskReport | null
  // metadata (do not use)
  __parameters: {supplierID?: string | null}, __returns: globalThis.Promise<RiskReport | null> | RiskReport | null, __self: never
  kind: 'action'
}