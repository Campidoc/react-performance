# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: 3.4 ms
- **Render duration**: 279.7 ms
- **Screenshot**: ![sort](./screenshots/baseline/sort_1.png)

### Interaction B: Search countries

- **Commit duration**: 6 ms
- **Render duration**: 208.1 ms
- **Screenshot**: ![search](./screenshots/baseline/search_1.png)

### Interaction C: Change year

- **Commit duration**: 5.1 ms
- **Render duration**: 20.9 ms
- **Screenshot**: ![year](./screenshots/baseline/year_1.png)

### Interaction D: Toggle column

- **Commit duration**: 5 ms
- **Render duration**: 23.2 ms
- **Screenshot**: ![columns](./screenshots/baseline/columns_1.png)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: 2.1 ms
- **Render duration**: 13.9 ms
- **Screenshot**: ![sort2](./screenshots/optimized/sort_2.png)

### Interaction B: Search countries

- **Commit duration**: 1.2 ms
- **Render duration**: 11.9 ms
- **Screenshot**: ![search2](./screenshots/optimized/search_2.png)

### Interaction C: Change year

- **Commit duration**: 1.4 ms
- **Render duration**: 27.4 ms
- **Screenshot**: ![year2](./screenshots/optimized/year_2.png)

### Interaction D: Toggle column

- **Commit duration**: 1 ms
- **Render duration**: 5.7 ms
- **Screenshot**: ![columns2](./screenshots/optimized/columns_2.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 279.7       | 13.9         | 95%     |
| Search countries | 208.1        | 11.9         | 94.3%     |
| Change year      | 20.9        | 27.4         | -31.1%     |
| Toggle column    | 23.2        | 5.7         | 75.4%     |
| **Average**      | **132.9**    | **14.7**     | **88.9%** |