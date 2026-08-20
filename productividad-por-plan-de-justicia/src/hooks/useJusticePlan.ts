import { useEffect, useState, useMemo } from 'react';
import { loadProductivityPlans } from '../data/productivityData';
import { JusticePlanDataset, JusticePlanInfo } from '../types';

const EMPTY_CHART = {
  title: '',
  subtitle: '',
  unit: '',
  years: ['2024', '2025', '2026'],
  avanceAlCorte: [0, 0, 0],
  restoDelAno: [0, 0, null],
  meta: [null, null, 0],
  totales: [0, 0, 0],
  porcentajesAvance: [0, 0, 0],
};

const FALLBACK_PLAN: JusticePlanInfo = {
  id: 'NACIONAL-PLANES DE JUSTICIA',
  planName: 'NACIONAL-PLANES DE JUSTICIA',
  shortTitle: 'NACIONAL-PLANES DE JUSTICIA',
  lastUpdated: '',
  chart1: { ...EMPTY_CHART },
  chart2: { ...EMPTY_CHART },
  chart3: { ...EMPTY_CHART },
  chart4: { ...EMPTY_CHART },
};

export function useJusticePlan(initialPlan = 'NACIONAL-PLANES DE JUSTICIA') {
  const [selectedPlanName, setSelectedPlanName] = useState<string>(initialPlan);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [allPlans, setAllPlans] = useState<JusticePlanDataset>({
    'NACIONAL-PLANES DE JUSTICIA': FALLBACK_PLAN,
  });

  useEffect(() => {
    let isActive = true;
    loadProductivityPlans()
      .then((plans) => {
        if (!isActive) return;
        setAllPlans(plans);
        setSelectedPlanName((current) => plans[current] ? current : 'NACIONAL-PLANES DE JUSTICIA');
      })
      .catch((error) => console.error('No fue posible cargar el catálogo de planes:', error));

    return () => {
      isActive = false;
    };
  }, []);

  const selectedPlan: JusticePlanInfo = useMemo(() => {
    return allPlans[selectedPlanName] || allPlans['NACIONAL-PLANES DE JUSTICIA'] || FALLBACK_PLAN;
  }, [allPlans, selectedPlanName]);

  const filteredPlans = useMemo(() => {
    return Object.keys(allPlans).filter((name) => {
      const plan = allPlans[name];
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        name.toLowerCase().includes(term) ||
        plan.shortTitle.toLowerCase().includes(term);

      return matchesSearch;
    });
  }, [allPlans, searchTerm]);

  return {
    selectedPlan,
    selectedPlanName,
    setSelectedPlanName,
    searchTerm,
    setSearchTerm,
    filteredPlans,
    allPlans,
    plansList: Object.keys(allPlans),
    // Aliases for compatibility
    selectedEntity: selectedPlan,
    setSelectedEntityName: setSelectedPlanName,
    filteredEntities: filteredPlans,
    allEntities: allPlans,
  };
}

// Backwards compatibility export
export const useEntityData = useJusticePlan;
