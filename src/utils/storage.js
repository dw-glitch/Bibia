// Funções utilitárias para gerenciamento de localStorage

const STORAGE_KEY = 'bia_medication_tracker';

export const loadMedicationDates = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
    return {};
  }
};

export const saveMedicationDates = (dates) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
  }
};

export const toggleMedicationDate = (dateKey) => {
  const dates = loadMedicationDates();
  if (dates[dateKey]) {
    delete dates[dateKey];
  } else {
    dates[dateKey] = {
      date: dateKey,
      timestamp: new Date().toISOString()
    };
  }
  saveMedicationDates(dates);
  return dates;
};

export const isMedicationTaken = (dateKey) => {
  const dates = loadMedicationDates();
  return !!dates[dateKey];
};

export const getStatistics = () => {
  const dates = loadMedicationDates();
  return {
    total: Object.keys(dates).length,
    dates: Object.keys(dates)
  };
};
