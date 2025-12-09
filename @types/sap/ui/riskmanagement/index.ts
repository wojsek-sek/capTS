// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './../../..';
import * as __ from './../../../_';

export function _SupplierAspect<TBase extends new (...args: any[]) => object>(Base: TBase) {
  return class Supplier extends _._managedAspect(_._cuidAspect(Base)) {
    declare name?: string | null
    declare country?: string | null
    declare email?: string | null
    declare phone?: string | null
    declare riskScore?: number | null
    declare riskCriticality?: number | null
    declare assessments?: __.Composition.of.many<Assessments>
    static override readonly kind: 'entity' | 'type' | 'aspect' = 'entity';
    declare static readonly keys: __.KeysOf<Supplier> & typeof _.cuid.keys;
    declare static readonly elements: __.ElementsOf<Supplier>;
    declare static readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
  };
}
export class Supplier extends _SupplierAspect(__.Entity) {}
Object.defineProperty(Supplier, 'name', { value: 'sap.ui.riskmanagement.Suppliers' })
Object.defineProperty(Supplier, 'is_singular', { value: true })
export class Suppliers extends Array<Supplier> {$count?: number}
Object.defineProperty(Suppliers, 'name', { value: 'sap.ui.riskmanagement.Suppliers' })

export function _AssessmentAspect<TBase extends new (...args: any[]) => object>(Base: TBase) {
  return class Assessment extends _._managedAspect(_._cuidAspect(Base)) {
    declare qualityRating?: number | null
    declare deliveryRating?: number | null
    declare comment?: string | null
    declare supplier?: __.Association.to<Supplier> | null
    declare supplier_ID?: string | null
    static override readonly kind: 'entity' | 'type' | 'aspect' = 'entity';
    declare static readonly keys: __.KeysOf<Assessment> & typeof _.cuid.keys;
    declare static readonly elements: __.ElementsOf<Assessment>;
    declare static readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
  };
}
export class Assessment extends _AssessmentAspect(__.Entity) {}
Object.defineProperty(Assessment, 'name', { value: 'sap.ui.riskmanagement.Assessments' })
Object.defineProperty(Assessment, 'is_singular', { value: true })
export class Assessments extends Array<Assessment> {$count?: number}
Object.defineProperty(Assessments, 'name', { value: 'sap.ui.riskmanagement.Assessments' })
