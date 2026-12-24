# Restaurant Margin Check

A free one page check for restaurant owners. Enter one month of sales and costs and it shows each cost as a share of sales, how it compares with typical ranges for Canadian restaurants, and where the most money is leaking.

<sub>HTML · CSS · JavaScript · GitHub Pages</sub>

[Open the margin check](https://juliocezarcarneiro.github.io/restaurant-margin-check/)

---

## What it does

- Works out food and drink, labour, rent, other costs and prime cost as a share of sales.
- Compares each with a published range for full service or quick service restaurants.
- Names the biggest leak and what closing it would add each month and year.
- Compares what is left with the average net profit of Canadian restaurants.

Everything runs in the browser. Nothing typed into the page is stored or sent anywhere.

## Benchmarks used

| Measure | Range | Source |
|---|---|---|
| Food and drink cost | 28 to 35% of sales | [Toast, restaurant benchmarks](https://pos.toasttab.com/blog/on-the-line/7-critical-restaurant-benchmarks) |
| Occupancy | 5 to 10% of sales | [Toast, restaurant benchmarks](https://pos.toasttab.com/blog/on-the-line/7-critical-restaurant-benchmarks) |
| Labour | 28 to 35% full service, 20 to 25% quick service | [7shifts, prime cost guide](https://7shifts.com/blog/restaurant-prime-cost-guide/) |
| Prime cost | 60 to 65% full service, 55 to 60% quick service | [7shifts, prime cost guide](https://7shifts.com/blog/restaurant-prime-cost-guide/) |
| Net profit | 2.5% average, 16.3% top quarter (2024) | [ISED Canadian Industry Statistics, NAICS 72251](https://ised-isde.canada.ca/app/ixb/cis/performance/72251) |

Ranges are starting points, not rules. A gap is a place to look first.

## Files

```text
restaurant-margin-check/
├── index.html   # the page
├── style.css    # layout and type (Inter)
└── app.js       # the calculations
```

## Contact

Julio Carneiro · Data Analyst · Toronto, ON
[LinkedIn](https://www.linkedin.com/in/juliocezarcarneiro/) · [Portfolio](https://github.com/juliocezarcarneiro) · [Email](mailto:juliocezarcarneiro@outlook.com)
