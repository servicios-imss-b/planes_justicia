import { useEffect, useMemo, useState } from 'react';
import { CluesChoice, emptyCluesEntity, loadCluesChoices, loadCluesEntity } from '../data/cluesData';
import { JusticePlanDataset, JusticePlanInfo } from '../types';

const INITIAL_CHOICE = { value: 'CARGANDO', label: 'Cargando catálogo CLUES...' };

export function useCluesProductivity() {
  const [choices, setChoices] = useState<CluesChoice[]>([INITIAL_CHOICE]);
  const [selectedId, setSelectedId] = useState(INITIAL_CHOICE.value);
  const [selectedEntity, setSelectedEntity] = useState<JusticePlanInfo>(emptyCluesEntity(INITIAL_CHOICE));
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCluesChoices().then((catalog) => {
      const valid = Array.from(
        new Map(
          catalog
            .filter((choice) => choice.value && choice.label)
            .map((choice) => [choice.value, choice]),
        ).values(),
      );
      setChoices(valid);
      if (valid.length) setSelectedId(valid[0].value);
    }).catch((error) => console.error('No fue posible cargar las CLUES:', error));
  }, []);

  const choiceById = useMemo(
    () => Object.fromEntries(choices.map((choice) => [choice.value, choice])),
    [choices],
  );

  useEffect(() => {
    const choice = choiceById[selectedId];
    if (!choice || choice.value === INITIAL_CHOICE.value) return;
    const controller = new AbortController();
    setSelectedEntity(emptyCluesEntity(choice));
    loadCluesEntity(choice, controller.signal)
      .then(setSelectedEntity)
      .catch((error) => {
        if (error.name !== 'AbortError') console.error('No fue posible consultar la CLUES:', error);
      });
    return () => controller.abort();
  }, [choiceById, selectedId]);

  const allEntities = useMemo<JusticePlanDataset>(() => Object.fromEntries(
    choices.map((choice) => [
      choice.value,
      choice.value === selectedEntity.id ? selectedEntity : emptyCluesEntity(choice),
    ]),
  ), [choices, selectedEntity]);

  const filteredEntities = useMemo(() => {
    const term = searchTerm.trim().toLocaleLowerCase('es');
    if (!term) return choices.map((choice) => choice.value);
    return choices
      .filter((choice) => `${choice.value} ${choice.label}`.toLocaleLowerCase('es').includes(term))
      .map((choice) => choice.value);
  }, [choices, searchTerm]);

  return {
    selectedEntity,
    setSelectedId,
    searchTerm,
    setSearchTerm,
    filteredEntities,
    allEntities,
  };
}