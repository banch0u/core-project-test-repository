import React, { lazy } from "react";
import {
  Route } from "react-router-dom";import QuestionnairesLayout from "../layout/QuestionnairesLayout";import Questionnnaires from "../pages/Questionnnaires";import {  QUESTIONNAIRES_TOPIC,
  QUESTIONNAIRES_SUBTOPIC,
  QUESTIONNAIRES_EXECUTION_RULES,
  QUESTIONNAIRES_DOCUMENT_RECIEVE_METHODS,
  QUESTIONNAIRES_DOCUMENT_TYPES,
  QUESTIONNAIRES_COUNTRIES,
  QUESTIONNAIRES_ORGANIZATIONS,
  QUESTIONNAIRES_STRUCTURES,
  QUESTIONNAIRES_APPLICATION_FORMS,
  QUESTIONNAIRES_DOCUMENT_WHOM,
  QUESTIONNAIRES_MARGIN_NOTE_TEXTS,
  QUESTIONNAIRES_BRANDS,
  QUESTIONNAIRES_CHASSIS_TYPES,
  QUESTIONNAIRES_COLORS,
  QUESTIONNAIRES_ENGINE_TYPES,
  QUESTIONNAIRES_GEARBOX_TYPES,
  QUESTIONNAIRES_ISSUED_AUTHORITIES,
  QUESTIONNAIRES_MODELS,
  QUESTIONNAIRES_OWNERSHIP_TYPES,
  QUESTIONNAIRES_TRANSMITTER_TYPES,
  QUESTIONNAIRES_VEHICLE_TYPES,
  QUESTIONNAIRES_ACADEMIC_DEGREES,
  QUESTIONNAIRES_DISABILITY_STATUSES,
  QUESTIONNAIRES_HONORARY_TITLES,
  QUESTIONNAIRES_MILITARY_STAFFS,
  QUESTIONNAIRES_MILITARY_CATEGORIES,
  QUESTIONNAIRES_MILITARY_RANKS,
  QUESTIONNAIRES_MILITARY_GROUPS,
  QUESTIONNAIRES_GENERAL_STRUCTURE_STATUSES,
  QUESTIONNAIRES_WORK_SCHEDULES,
  QUESTIONNAIRES_SPECIALIZATIONS,
  QUESTIONNAIRES_WAR_PARTICIPANTS,
  QUESTIONNAIRES_GENERAL_STRUCTURE_TYPES,
  QUESTIONNAIRES_EDUCATION_INSTITUTIONS,
  QUESTIONNAIRES_EDUCATION_PAYMENTS,
  QUESTIONNAIRES_EDUCATION_LEVELS,
  QUESTIONNAIRES_REPRIMAND_TYPES,
  QUESTIONNAIRES_SPECIAL_DAYS,
  QUESTIONNAIRES_CATEGORIES,
  QUESTIONNAIRES_REGIONS,
  QUESTIONNAIRES_AREAS,
  QUESTIONNAIRES_COMPANIES,
  QUESTIONNAIRES_POSITIONS,
  QUESTIONNAIRES_HALLS,
  QUESTIONNAIRES_DRIVING_CATEGORIES,
  QUESTIONNAIRES_EMPLOYEE_CONFIGURATIONS,
  QUESTIONNAIRES_CONTRAGENTTYPES,
  QUESTIONNAIRES_CONTRACTTYPES,
  QUESTIONNAIRES_CONTRACTCURRENCIES,
  QUESTIONNAIRES_ORDERS,
  QUESTIONNAIRES_WORK_MODES,
  QUESTIONNAIRES_VEHICLE_CATEGORIES,
  QUESTIONNAIRES_CHEMICALS,
  QUESTIONNAIRES_REPAIR_TYPES,
  QUESTIONNAIRES_DETAIL_PARTS,
  QUESTIONNAIRES_MEASUREMENT_TYPES,
  QUESTIONNAIRES_REPAIRMENT_WORK_TYPES,
  QUESTIONNAIRES_PENALTY_TYPES,
  QUESTIONNAIRES_CRUSH_REASONS,
  QUESTIONNAIRES_INSURANCE_TYPES,
  QUESTIONNAIRES_EXTRA_SERVICES,
  QUESTIONNAIRES_FUEL_TYPES,
  QUESTIONNAIRES_OIL_FIELDS,
  QUESTIONNAIRES_VEHICLE_GROUPS,
  QUESTIONNAIRES_OWNERS,
  QUESTIONNAIRES_CONTRACTTOPICS,
  QUESTIONNAIRES_CONTRACTTYPESSUBTYPES,
  QUESTIONNAIRES_DEFAULTAGREEMENTPLANS,
  QUESTIONNAIRES_ROUTELOCATIONS,
  QUESTIONNAIRES_INTERNALSTRUCTURE,
  QUESTIONNAIRES_FIELD,
  QUESTIONNAIRES_WELL,
  QUESTIONNAIRES_BARREL,
  QUESTIONNAIRES_BUDGETCOMPONENTS,
  QUESTIONNAIRES_DEPARTMENTS,
  QUESTIONNAIRES_PENTIONS,
  QUESTIONNAIRES_PROJECTS,
  QUESTIONNAIRES_CUSTOMERS,
  QUESTIONNAIRES_INVENTORYBRANDS,
  QUESTIONNAIRES_INVENTORYCATEGORIES,
  QUESTIONNAIRES_INVENTORYMODELS,
  QUESTIONNAIRES_INVENTORYPACKAGETYPES,
  QUESTIONNAIRES_INVENTORYTECHNICALDETAILS,
  QUESTIONNAIRES_VENDORCATEGORIES,
  QUESTIONNAIRES_ATTESTATIONS,
  QUESTIONNAIRES_OILTYPES
} from "../utils/path";
import QuestionnairesEmployeeConfigurations from "../pages/Questionnnaires/QuestionnairesEmployeeConfigurations";
import QuestionnairesInsurancetypesContents from "../pages/Questionnnaires/QuestionnairesInsurancetypesContent";

// Each questionnaire page loads when it is first opened, not with the app.
// questionnaireGenerator adds new pages to this block.
const QuestionnairesinventoryPackageTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesinventoryPackageTypesContent"));
const QuestionnairesInventoryTechnicalDetailsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesInventoryTechnicalDetailsContent"));
const QuestionnairesVendorCategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesVendorCategoriesContent"));
const QuestionnairesAttestationsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesAttestationsContent"));
const QuestionnairesPentionsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesPentionsContent"));
const QuestionnairesProjectsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesProjectsContent"));
const QuestionnairesCustomersContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesCustomersContent"));
const QuestionnairesInventoryBrandsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesInventoryBrandsContent"));
const QuestionnairesInventoryCategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesInventoryCategoriesContent"));
const QuestionnairesInventoryModelsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesInventoryModelsContent"));
const QuestionnairesBudgetComponentsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesBudgetComponentsContent"));
const QuestionnairesDepartmentsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDepartmentsContent"));
const QuestionnairesContractTopicsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesContractTopicsContent"));
const QuestionnairesContractTypesSubtypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesContractTypesSubtypesContent"));
const QuestionnairesDefaultAgreementPlansContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDefaultAgreementPlansContent"));
const QuestionnairesRouteLocationsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesRouteLocationsContent"));
const QuestionnairesInternalStructureContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesInternalStructureContent"));
const QuestionnairesOwnersContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOwnersContent"));
const QuestionnairesTopicContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesTopicContent"));
const QuestionnairesSubtopicContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesSubtopicContent"));
const QuestionnairesExecutionRulesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesExecutionRulesContent"));
const QuestionnairesDocumentRecieveMethodsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDocumentRecieveMethodsContent"));
const QuestionnairesDocumentTypeContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDocumentTypeContent"));
const QuestionnairesCountriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesCountriesContent"));
const QuestionnairesOrganizationsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOrganizationsContent"));
const QuestionnairesStructuresContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesStructuresContent"));
const QuestionnairesApplicationFormContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesApplicationFormContent"));
const QuestionnairesDocumentWhomContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDocumentWhomContent"));
const QuestionnairesMarginNoteTextsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMarginNoteTextsContent"));
const QuestionnairesBrandsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesBrandsContent"));
const QuestionnairesChassisTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesChassisTypesContent"));
const QuestionnairesColorsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesColorsContent"));
const QuestionnairesEngineTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesEngineTypesContent"));
const QuestionnairesGearboxTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesGearboxTypesContent"));
const QuestionnairesModelsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesModelsContent"));
const QuestionnairesOwnershipTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOwnershipTypesContent"));
const QuestionnairesTransmitterTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesTransmitterTypesContent"));
const QuestionnairesVehicleTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesVehicleTypesContent"));
const QuestionnairesIssuedAuthoritiesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesIssuedAuthoritiesContent"));
const QuestionnairesAcademicdegreesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesAcademicdegreesContent"));
const QuestionnairesDisabilitystatusesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDisabilitystatusesContent"));
const QuestionnairesHonorarytitlesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesHonorarytitlesContent"));
const QuestionnairesMilitarystaffsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMilitarystaffsContent"));
const QuestionnairesMilitarycategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMilitarycategoriesContent"));
const QuestionnairesMilitaryranksContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMilitaryranksContent"));
const QuestionnairesMilitarygroupsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMilitarygroupsContent"));
const QuestionnairesGeneralstructurestatusesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesGeneralstructurestatusesContent"));
const QuestionnairesWorkschedulesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesWorkschedulesContent"));
const QuestionnairesSpecializationsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesSpecializationsContent"));
const QuestionnairesWarparticipantsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesWarparticipantsContent"));
const QuestionnairesGeneralstructuretypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesGeneralstructuretypesContent"));
const QuestionnairesEducationinstitutionsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesEducationinstitutionsContent"));
const QuestionnairesEducationpaymentsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesEducationpaymentsContent"));
const QuestionnairesEducationlevelsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesEducationlevelsContent"));
const QuestionnairesReprimandtypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesReprimandtypesContent"));
const QuestionnairesSpecialdaysContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesSpecialdaysContent"));
const QuestionnairesCategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesCategoriesContent"));
const QuestionnairesRegionsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesRegionsContent"));
const QuestionnairesAreasContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesAreasContent"));
const QuestionnairesCompaniesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesCompaniesContent"));
const QuestionnairesPositionsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesPositionsContent"));
const QuestionnairesHallsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesHallsContent"));
const QuestionnairesDrivingcategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDrivingcategoriesContent"));
const QuestionnairesContragenttypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesContragenttypesContent"));
const QuestionnairesContracttypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesContracttypesContent"));
const QuestionnairesContractcurrenciesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesContractcurrenciesContent"));
const QuestionnairesOrdersContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOrdersContent"));
const QuestionnairesWorkModesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesWorkModesContent"));
const QuestionnairesVehicleCategoriesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesVehicleCategoriesContent"));
const QuestionnairesChemicalsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesChemicalsContent"));
const QuestionnairesRepairTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesRepairTypesContent"));
const QuestionnairesDetailPartsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesDetailPartsContent"));
const QuestionnairesMeasurementTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesMeasurementTypesContent"));
const QuestionnairesRepairmentWorkTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesRepairmentWorkTypesContent"));
const QuestionnairesPenaltyTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesPenaltyTypesContent"));
const QuestionnairesCrushReasonsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesCrushReasonsContent"));
const QuestionnairesExtraServicesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesExtraServicesContent"));
const QuestionnairesFuelTypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesFuelTypesContent"));
const QuestionnairesOilFieldsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOilFieldsContent"));
const QuestionnairesVehicleGroupsContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesVehicleGroupsContent"));
const QuestionnairesFieldContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesFieldContent"));
const QuestionnairesWellContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesWellContent"));
const QuestionnairesBarrelContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesBarrelContent"));

// ---- generated import by questionnaireGenerator: Oiltypes ----
const QuestionnairesOiltypesContent = lazy(() => import("../pages/Questionnnaires/QuestionnairesOiltypesContent"));

export const questionnairesRoutes = (allowed) => {
  return (
    <>
      {/* Document Circulation Routes */}
      <Route
        path="questionnaires"
        element={<QuestionnairesLayout allowed={allowed} />}>
        <Route index element={<Questionnnaires />} />
        <Route
          path={QUESTIONNAIRES_TOPIC}
          element={<QuestionnairesTopicContent />}
        />
        <Route
          path={QUESTIONNAIRES_SUBTOPIC}
          element={<QuestionnairesSubtopicContent />}
        />
        <Route
          path={QUESTIONNAIRES_EXECUTION_RULES}
          element={<QuestionnairesExecutionRulesContent />}
        />
        <Route
          path={QUESTIONNAIRES_DOCUMENT_RECIEVE_METHODS}
          element={<QuestionnairesDocumentRecieveMethodsContent />}
        />
        <Route
          path={QUESTIONNAIRES_DOCUMENT_TYPES}
          element={<QuestionnairesDocumentTypeContent />}
        />
        <Route
          path={QUESTIONNAIRES_COUNTRIES}
          element={<QuestionnairesCountriesContent />}
        />

        <Route
          path={QUESTIONNAIRES_ORGANIZATIONS}
          element={<QuestionnairesOrganizationsContent />}
        />
        <Route
          path={QUESTIONNAIRES_STRUCTURES}
          element={<QuestionnairesStructuresContent />}
        />
        <Route
          path={QUESTIONNAIRES_APPLICATION_FORMS}
          element={<QuestionnairesApplicationFormContent />}
        />
        <Route
          path={QUESTIONNAIRES_DOCUMENT_WHOM}
          element={<QuestionnairesDocumentWhomContent />}
        />
        <Route
          path={QUESTIONNAIRES_MARGIN_NOTE_TEXTS}
          element={<QuestionnairesMarginNoteTextsContent />}
        />
        <Route
          path={QUESTIONNAIRES_BRANDS}
          element={<QuestionnairesBrandsContent />}
        />
        <Route
          path={QUESTIONNAIRES_CHASSIS_TYPES}
          element={<QuestionnairesChassisTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_COLORS}
          element={<QuestionnairesColorsContent />}
        />

        <Route
          path={QUESTIONNAIRES_ENGINE_TYPES}
          element={<QuestionnairesEngineTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_GEARBOX_TYPES}
          element={<QuestionnairesGearboxTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_ISSUED_AUTHORITIES}
          element={<QuestionnairesIssuedAuthoritiesContent />}
        />
        <Route
          path={QUESTIONNAIRES_MODELS}
          element={<QuestionnairesModelsContent />}
        />
        <Route
          path={QUESTIONNAIRES_OWNERSHIP_TYPES}
          element={<QuestionnairesOwnershipTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_TRANSMITTER_TYPES}
          element={<QuestionnairesTransmitterTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_VEHICLE_TYPES}
          element={<QuestionnairesVehicleTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_ACADEMIC_DEGREES}
          element={<QuestionnairesAcademicdegreesContent />}
        />
        <Route
          path={QUESTIONNAIRES_DISABILITY_STATUSES}
          element={<QuestionnairesDisabilitystatusesContent />}
        />
        <Route
          path={QUESTIONNAIRES_HONORARY_TITLES}
          element={<QuestionnairesHonorarytitlesContent />}
        />
        <Route
          path={QUESTIONNAIRES_MILITARY_STAFFS}
          element={<QuestionnairesMilitarystaffsContent />}
        />
        <Route
          path={QUESTIONNAIRES_MILITARY_CATEGORIES}
          element={<QuestionnairesMilitarycategoriesContent />}
        />
        <Route
          path={QUESTIONNAIRES_MILITARY_RANKS}
          element={<QuestionnairesMilitaryranksContent />}
        />
        <Route
          path={QUESTIONNAIRES_MILITARY_GROUPS}
          element={<QuestionnairesMilitarygroupsContent />}
        />
        <Route
          path={QUESTIONNAIRES_GENERAL_STRUCTURE_STATUSES}
          element={<QuestionnairesGeneralstructurestatusesContent />}
        />
        <Route
          path={QUESTIONNAIRES_WORK_SCHEDULES}
          element={<QuestionnairesWorkschedulesContent />}
        />
        <Route
          path={QUESTIONNAIRES_SPECIALIZATIONS}
          element={<QuestionnairesSpecializationsContent />}
        />
        <Route
          path={QUESTIONNAIRES_WAR_PARTICIPANTS}
          element={<QuestionnairesWarparticipantsContent />}
        />
        <Route
          path={QUESTIONNAIRES_GENERAL_STRUCTURE_TYPES}
          element={<QuestionnairesGeneralstructuretypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_EDUCATION_INSTITUTIONS}
          element={<QuestionnairesEducationinstitutionsContent />}
        />
        <Route
          path={QUESTIONNAIRES_EDUCATION_PAYMENTS}
          element={<QuestionnairesEducationpaymentsContent />}
        />
        <Route
          path={QUESTIONNAIRES_EDUCATION_LEVELS}
          element={<QuestionnairesEducationlevelsContent />}
        />
        <Route
          path={QUESTIONNAIRES_REPRIMAND_TYPES}
          element={<QuestionnairesReprimandtypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_SPECIAL_DAYS}
          element={<QuestionnairesSpecialdaysContent />}
        />
        <Route
          path={QUESTIONNAIRES_CATEGORIES}
          element={<QuestionnairesCategoriesContent />}
        />
        <Route
          path={QUESTIONNAIRES_REGIONS}
          element={<QuestionnairesRegionsContent />}
        />
        <Route
          path={QUESTIONNAIRES_AREAS}
          element={<QuestionnairesAreasContent />}
        />
        <Route
          path={QUESTIONNAIRES_COMPANIES}
          element={<QuestionnairesCompaniesContent />}
        />
        <Route
          path={QUESTIONNAIRES_POSITIONS}
          element={<QuestionnairesPositionsContent />}
        />
        <Route
          path={QUESTIONNAIRES_HALLS}
          element={<QuestionnairesHallsContent />}
        />
        <Route
          path={QUESTIONNAIRES_DRIVING_CATEGORIES}
          element={<QuestionnairesDrivingcategoriesContent />}
        />
        <Route
          path={QUESTIONNAIRES_EMPLOYEE_CONFIGURATIONS}
          element={<QuestionnairesEmployeeConfigurations />}
        />
        <Route
          path={QUESTIONNAIRES_CONTRAGENTTYPES}
          element={<QuestionnairesContragenttypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_CONTRACTTYPES}
          element={<QuestionnairesContracttypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_CONTRACTCURRENCIES}
          element={<QuestionnairesContractcurrenciesContent />}
        />
        <Route
          path={QUESTIONNAIRES_ORDERS}
          element={<QuestionnairesOrdersContent />}
        />
        <Route
          path={QUESTIONNAIRES_WORK_MODES}
          element={<QuestionnairesWorkModesContent />}
        />
        <Route
          path={QUESTIONNAIRES_VEHICLE_CATEGORIES}
          element={<QuestionnairesVehicleCategoriesContent />}
        />
        <Route
          path={QUESTIONNAIRES_CHEMICALS}
          element={<QuestionnairesChemicalsContent />}
        />
        <Route
          path={QUESTIONNAIRES_REPAIR_TYPES}
          element={<QuestionnairesRepairTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_DETAIL_PARTS}
          element={<QuestionnairesDetailPartsContent />}
        />
        <Route
          path={QUESTIONNAIRES_MEASUREMENT_TYPES}
          element={<QuestionnairesMeasurementTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_REPAIRMENT_WORK_TYPES}
          element={<QuestionnairesRepairmentWorkTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_PENALTY_TYPES}
          element={<QuestionnairesPenaltyTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_CRUSH_REASONS}
          element={<QuestionnairesCrushReasonsContent />}
        />
        <Route
          path={QUESTIONNAIRES_INSURANCE_TYPES}
          element={<QuestionnairesInsurancetypesContents />}
        />
        <Route
          path={QUESTIONNAIRES_EXTRA_SERVICES}
          element={<QuestionnairesExtraServicesContent />}
        />
        <Route
          path={QUESTIONNAIRES_FUEL_TYPES}
          element={<QuestionnairesFuelTypesContent />}
        />
        <Route
          path={QUESTIONNAIRES_OIL_FIELDS}
          element={<QuestionnairesOilFieldsContent />}
        />
        <Route
          path={QUESTIONNAIRES_VEHICLE_GROUPS}
          element={<QuestionnairesVehicleGroupsContent />}
        />

        <Route
          path={QUESTIONNAIRES_OWNERS}
          element={<QuestionnairesOwnersContent />}
        />

        <Route
          path={QUESTIONNAIRES_CONTRACTTOPICS}
          element={<QuestionnairesContractTopicsContent />}
        />

        <Route
          path={QUESTIONNAIRES_CONTRACTTYPESSUBTYPES}
          element={<QuestionnairesContractTypesSubtypesContent />}
        />

        <Route
          path={QUESTIONNAIRES_DEFAULTAGREEMENTPLANS}
          element={<QuestionnairesDefaultAgreementPlansContent />}
        />

        <Route
          path={QUESTIONNAIRES_ROUTELOCATIONS}
          element={<QuestionnairesRouteLocationsContent />}
        />

        <Route
          path={QUESTIONNAIRES_INTERNALSTRUCTURE}
          element={<QuestionnairesInternalStructureContent />}
        />

        <Route
          path={QUESTIONNAIRES_FIELD}
          element={<QuestionnairesFieldContent />}
        />

        <Route
          path={QUESTIONNAIRES_WELL}
          element={<QuestionnairesWellContent />}
        />

        <Route
          path={QUESTIONNAIRES_BARREL}
          element={<QuestionnairesBarrelContent />}
        />

        <Route
          path={QUESTIONNAIRES_BUDGETCOMPONENTS}
          element={<QuestionnairesBudgetComponentsContent />}
        />

        <Route
          path={QUESTIONNAIRES_DEPARTMENTS}
          element={<QuestionnairesDepartmentsContent />}
        />

        <Route
          path={QUESTIONNAIRES_PENTIONS}
          element={<QuestionnairesPentionsContent />}
        />

        <Route
          path={QUESTIONNAIRES_PROJECTS}
          element={<QuestionnairesProjectsContent />}
        />

        <Route
          path={QUESTIONNAIRES_CUSTOMERS}
          element={<QuestionnairesCustomersContent />}
        />

        <Route
          path={QUESTIONNAIRES_INVENTORYBRANDS}
          element={<QuestionnairesInventoryBrandsContent />}
        />

        <Route
          path={QUESTIONNAIRES_INVENTORYCATEGORIES}
          element={<QuestionnairesInventoryCategoriesContent />}
        />

        <Route
          path={QUESTIONNAIRES_INVENTORYMODELS}
          element={<QuestionnairesInventoryModelsContent />}
        />
      
        <Route 
          path={QUESTIONNAIRES_INVENTORYPACKAGETYPES} 
          element={<QuestionnairesinventoryPackageTypesContent />} 
        />

        <Route 
          path={QUESTIONNAIRES_INVENTORYTECHNICALDETAILS} 
          element={<QuestionnairesInventoryTechnicalDetailsContent />} 
        />

        <Route 
          path={QUESTIONNAIRES_VENDORCATEGORIES} 
          element={<QuestionnairesVendorCategoriesContent />} 
        />

        <Route 
          path={QUESTIONNAIRES_ATTESTATIONS} 
          element={<QuestionnairesAttestationsContent />} 
        />

        <Route 
          path={QUESTIONNAIRES_OILTYPES} 
          element={<QuestionnairesOiltypesContent />} 
        />
</Route>
    </>
  );
};
