# **App Name**: Lineage Whisperer

## Core Features:

- Natural Language Lineage Query: Provides a text input field for users to ask natural language questions about data lineage, such as 'what uses customers.ltv?'.
- AI-powered Query Interpretation: Leverages a large language model tool to extract specific 'table_name.column_name' identifiers from user questions, enhancing lineage query accuracy.
- OpenMetadata Lineage Retrieval: Integrates with the OpenMetadata SDK to fetch comprehensive column-level lineage, including both upstream and downstream dependencies.
- Interactive Lineage Visualization: Presents the retrieved lineage information in an intuitive display, highlighting dependent tables, columns, linked dashboards, and data ownership.
- Robust Fallback Mechanism: Includes a fallback system to process queries via simple keyword matching if the AI model encounters issues, ensuring continuous operation.

## Style Guidelines:

- A deep, near-black background (`#1B2123`) with a subtle blue undertone, creating a focused and sophisticated canvas suitable for complex data exploration.
- Primary action color: A vibrant, cool blue (`#7AC3E5`), signaling clarity, data intelligence, and trust in a dark-themed interface.
- Accent color: A luminous aquamarine (`#9BF3EA`) that provides an energizing contrast, drawing attention to interactive elements and highlighting key lineage pathways.
- Body and headline font: 'Inter' (sans-serif) for its modern, objective readability suitable for displaying complex data structures and queries.
- Clean, line-art style icons that represent data connections, flow, and hierarchy, maintaining a sleek, modern aesthetic consistent with technical tools.
- A structured, multi-pane layout for efficient navigation, featuring a prominent input area and a clear, hierarchical display zone for lineage results to prevent visual clutter.
- Subtle transition animations for loading data and expanding lineage nodes, enhancing the user experience without distraction, suggesting data 'flows' and 'connects'.