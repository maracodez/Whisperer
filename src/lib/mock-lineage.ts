
export type Entity = {
  id: string;
  name: string;
  type: 'table' | 'dashboard' | 'column';
  owner: string;
  description: string;
  columns?: string[];
};

export type LineageEdge = {
  from: string;
  to: string;
  type: 'upstream' | 'downstream';
};

export type LineageResult = {
  tableName: string;
  columnName: string;
  upstream: Entity[];
  downstream: Entity[];
  dashboards: Entity[];
  owner: string;
};

const MOCK_ENTITIES: Record<string, Entity> = {
  'raw_sales_data': {
    id: '1',
    name: 'raw_sales_data',
    type: 'table',
    owner: 'data_eng_team',
    description: 'Raw sales records from transactional systems',
    columns: ['id', 'amount', 'customer_id', 'timestamp']
  },
  'customers': {
    id: '2',
    name: 'customers',
    type: 'table',
    owner: 'crm_admin',
    description: 'Master customer record table',
    columns: ['id', 'email', 'name', 'ltv', 'region']
  },
  'orders': {
    id: '3',
    name: 'orders',
    type: 'table',
    owner: 'sales_ops',
    description: 'Cleaned and enriched order data',
    columns: ['id', 'customer_id', 'total_price', 'status']
  },
  'marketing_segmentation': {
    id: '4',
    name: 'marketing_segmentation',
    type: 'table',
    owner: 'marketing_analytics',
    description: 'Marketing scores and segments per customer',
    columns: ['customer_id', 'segment', 'score']
  },
  'sales_performance_dashboard': {
    id: '5',
    name: 'sales_performance_dashboard',
    type: 'dashboard',
    owner: 'executive_team',
    description: 'Weekly sales and revenue performance'
  },
  'customer_insights_dashboard': {
    id: '6',
    name: 'customer_insights_dashboard',
    type: 'dashboard',
    owner: 'growth_team',
    description: 'Customer retention and LTV metrics'
  }
};

const COLUMN_LINEAGE: LineageEdge[] = [
  { from: 'raw_sales_data.customer_id', to: 'orders.customer_id', type: 'downstream' },
  { from: 'customers.id', to: 'orders.customer_id', type: 'downstream' },
  { from: 'customers.ltv', to: 'marketing_segmentation.score', type: 'downstream' },
  { from: 'orders.total_price', to: 'sales_performance_dashboard', type: 'downstream' },
  { from: 'marketing_segmentation.score', to: 'customer_insights_dashboard', type: 'downstream' },
  { from: 'customers.ltv', to: 'customer_insights_dashboard', type: 'downstream' },
];

export async function getLineage(table: string, column: string): Promise<LineageResult | null> {
  const normalizedTable = table.toLowerCase();
  const normalizedColumn = column?.toLowerCase();
  
  const targetKey = normalizedColumn ? `${normalizedTable}.${normalizedColumn}` : normalizedTable;
  
  // Find downstream entities
  const downstream = COLUMN_LINEAGE
    .filter(edge => edge.from.toLowerCase() === targetKey || edge.from.toLowerCase().startsWith(`${normalizedTable}.`))
    .map(edge => {
      const entityKey = edge.to.split('.')[0].toLowerCase();
      return MOCK_ENTITIES[entityKey];
    })
    .filter(Boolean);

  // Find upstream entities
  const upstream = COLUMN_LINEAGE
    .filter(edge => edge.to.toLowerCase() === targetKey || edge.to.toLowerCase().startsWith(`${normalizedTable}.`))
    .map(edge => {
      const entityKey = edge.from.split('.')[0].toLowerCase();
      return MOCK_ENTITIES[entityKey];
    })
    .filter(Boolean);

  const mainTable = MOCK_ENTITIES[normalizedTable];
  if (!mainTable) return null;

  const dashboards = downstream.filter(e => e.type === 'dashboard');
  const downstreamTables = downstream.filter(e => e.type === 'table');

  return {
    tableName: normalizedTable,
    columnName: normalizedColumn,
    upstream: Array.from(new Map(upstream.map(e => [e.id, e])).values()),
    downstream: Array.from(new Map(downstreamTables.map(e => [e.id, e])).values()),
    dashboards: Array.from(new Map(dashboards.map(e => [e.id, e])).values()),
    owner: mainTable.owner
  };
}

export function keywordFallback(question: string): { tableName: string; columnName: string } {
  const words = question.toLowerCase().split(/[\s,?/!]+/);
  const knownTables = Object.keys(MOCK_ENTITIES);
  
  let tableName = '';
  let columnName = '';

  for (const word of words) {
    // Check for dot notation: table.column
    if (word.includes('.')) {
      const parts = word.split('.');
      if (knownTables.includes(parts[0])) {
        tableName = parts[0];
        columnName = parts[1];
        break;
      }
    }
    // Check for direct table mention
    if (knownTables.includes(word)) {
      tableName = word;
    }
  }

  return { tableName, columnName };
}
