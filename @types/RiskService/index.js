// This is an automatically generated file. Please do not change its contents manually!
const { createEntityProxy } = require('./../_')
// service
const RiskService = { name: 'RiskService' }
module.exports = RiskService
module.exports.RiskService = RiskService
// Suppliers
module.exports.Supplier = createEntityProxy(['RiskService', 'Suppliers'], { target: { is_singular: true } })
module.exports.Suppliers = createEntityProxy(['RiskService', 'Suppliers'], { target: { is_singular: false }})
// Assessments
module.exports.Assessment = createEntityProxy(['RiskService', 'Assessments'], { target: { is_singular: true } })
module.exports.Assessments = createEntityProxy(['RiskService', 'Assessments'], { target: { is_singular: false }})
// RiskReport
module.exports.RiskReport = createEntityProxy(['RiskService', 'RiskReport'], { target: { is_singular: true } })
// events
// actions
module.exports.recalculateRisk = 'recalculateRisk'
// enums
