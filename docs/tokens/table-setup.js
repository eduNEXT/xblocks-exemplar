function colorCell(cell) {
  const value = cell.getValue();
  const el = document.createElement('span');
  el.style.padding = '0.25em';
  el.style.backgroundColor = value;
  el.style.color = `contrast-color(${value})`;
  el.innerText = value;
  return el;
}
const dropDownFilter = {
  headerFilter: 'list',
  headerFilterParams: {
    valuesLookup: (table) => {
      console.log(table);
      return [
        ...new Set(
          table
            .getColumn()
            .getCells()
            .map((cell) => cell.getValue())
            .filter((val) => val),
        ),
        { label: '(All)', value: null },
      ];
    },
    // clearable: true,
    sort: 'asc',
  },
  headerFilterFunc: '=',
};

const table = new Tabulator('#tokens-table', {
  ajaxURL: 'tokens.json',
  dataLoaderError: `
    <strong>There was an error loading the data</strong><br/>
    You may need to generate it using:<br> <code>mise run build:tokens</code>
    `,
  // Set to a high value so the error is visible for a long time.
  dataLoaderErrorTimeout: 1000000,
  ajaxConfig: { method: 'GET', cache: 'no-store' }, // never reuse a cached tokens.json
  layout: 'fitDataStretch',
  groupBy: ['block'],
  columnDefaults: { headerFilter: 'input' },
  columns: [
    {
      title: 'Location',
      columns: [
        { title: 'Block', field: 'block', ...dropDownFilter },
        { title: 'Variant', field: 'variant', ...dropDownFilter },
      ],
    },
    { title: 'Name', field: 'name' },
    { title: 'Type', field: 'type', ...dropDownFilter },
    {
      title: 'Value',
      columns: [
        {
          title: 'Resolved',
          field: 'value',
          formatter: 'adaptable',
          formatterParams: {
            formatterLookup: (cell) => {
              if (
                cell.getData().type === 'color' ||
                cell.getValue().startsWith('#')
              ) {
                return colorCell;
              }
              return 'plaintext';
            },
          },
        },
        {
          title: 'Original',
          field: 'originalValue',
        },
      ],
    },
    { title: 'Description', field: 'description', formatter: 'textarea' },
  ],
});
