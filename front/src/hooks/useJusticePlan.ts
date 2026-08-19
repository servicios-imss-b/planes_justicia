import { useState, useMemo } from 'react';
import { JUSTICE_PLANS_DATA, JUSTICE_PLANS_LIST } from '../data/justicePlanData';
import { JusticePlanInfo } from '../types';

export function useJusticePlan(initialPlan = "Plan de Justicia y Transformación Nacional (Consolidado)") {
  const [selectedPlanName, setSelectedPlanName] = useState<string>(initialPlan);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeRegion, setActiveRegion] = useState<string>('Todas');

  const selectedPlan: JusticePlanInfo = useMemo(() => {
    return JUSTICE_PLANS_DATA[selectedPlanName] || JUSTICE_PLANS_DATA["Plan de Justicia y Transformación Nacional (Consolidado)"];
  }, [selectedPlanName]);

  const filteredPlans = useMemo(() => {
    return JUSTICE_PLANS_LIST.filter((name) => {
      const plan = JUSTICE_PLANS_DATA[name];
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        name.toLowerCase().includes(term) ||
        plan.shortTitle.toLowerCase().includes(term) ||
        plan.targetPeoples.toLowerCase().includes(term) ||
        plan.statesCovered.some((st) => st.toLowerCase().includes(term)) ||
        plan.region.toLowerCase().includes(term);

      const matchesRegion = activeRegion === 'Todas' || plan.region === activeRegion;

      return matchesSearch && matchesRegion;
    });
  }, [searchTerm, activeRegion]);

  const regions = ['Todas', 'Nacional', 'Noroeste', 'Norte', 'Occidente', 'Sur-Sureste'];

  return {
    selectedPlan,
    selectedPlanName,
    setSelectedPlanName,
    searchTerm,
    setSearchTerm,
    activeRegion,
    setActiveRegion,
    filteredPlans,
    regions,
    allPlans: JUSTICE_PLANS_DATA,
    plansList: JUSTICE_PLANS_LIST,
    // Aliases for compatibility
    selectedEntity: selectedPlan,
    setSelectedEntityName: setSelectedPlanName,
    filteredEntities: filteredPlans,
    allEntities: JUSTICE_PLANS_DATA,
  };
}

// Backwards compatibility export
export const useEntityData = useJusticePlan;
