import { memo, useMemo } from 'react';
import { FixedSizeList as List } from 'react-window';
import type { Country } from '../../types';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

interface RowProps {
  data: {
    countries: Country[];
    selectedYear: number;
    selectedColumns: string[];
  };
  index: number;
  style: React.CSSProperties;
}

const Row = memo(({ data, index, style }: RowProps) => {
  const { countries, selectedYear, selectedColumns } = data;
  const country = countries[index];

  if (!country) {
    return null;
  }

  return (
    <div style={style}>
      <CountryCard
        country={country}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
      />
    </div>
  );
});

Row.displayName = 'Row';

export const CountryList = memo(({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) => {
  const filteredCountries = useMemo(() => {
    return countries
      .filter((c) => {
        const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRegion = !selectedRegion || c.data.some((d) => d.region === selectedRegion);
        return matchesSearch && matchesRegion;
      })
      .sort((a, b) => {
        if (sortField === 'name') {
          return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
        } else {
          const popA = getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
          const popB = getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;
          return sortOrder === 'asc' ? popA - popB : popB - popA;
        }
      });
  }, [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]);

  const itemData = useMemo(() => ({
    countries: filteredCountries,
    selectedYear,
    selectedColumns,
  }), [filteredCountries, selectedYear, selectedColumns]);

  const ROW_HEIGHT = 180;

  if (filteredCountries.length === 0) {
    return <div className={styles.noResults}>No countries found</div>;
  }

  return (
    <div className={styles.countryList}>
      <List
        height={600}
        itemCount={filteredCountries.length}
        itemSize={ROW_HEIGHT}
        itemData={itemData}
        width="100%"
      >
        {Row}
      </List>
    </div>
  );
});