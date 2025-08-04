import type { GraphData, FormNode, FormEdge, FormField } from '../types';

export const fetchFormsData = async (): Promise<GraphData> => {
  const tenantId = '123'; // Nilai ini tidak terlalu penting selama bukan string kosong atau mengandung '/'
  const actionBlueprintId = 'bp_456'; // Nilai ini juga tidak terlalu penting
  // blueprintVersionId tidak lagi digunakan dalam URL karena tidak cocok dengan regex server Anda

  // UBAH URL INI: Hapus ${blueprintVersionId}
  const url = `http://localhost:3000/api/v1/${tenantId}/actions/blueprints/${actionBlueprintId}/graph`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData.error || 'Unknown error'}`);
    }

    const apiData = await response.json();

    const formsDataRaw = apiData.forms || [];
    const nodesDataRaw = apiData.nodes || [];
    const edgesDataRaw = apiData.edges || [];

    const formsMap = new Map<string, any>();
    formsDataRaw.forEach((formApi: any) => {
      formsMap.set(formApi.id, formApi);
    });

    const nodes: FormNode[] = nodesDataRaw
      .filter((node: any) => node.type === 'form')
      .map((node: any) => {
        const componentId = node.data?.component_id;
        const formDetail = componentId ? formsMap.get(componentId) : undefined;

        const fields: FormField[] = [];
        if (formDetail && formDetail.field_schema && formDetail.field_schema.properties) {
          for (const key in formDetail.field_schema.properties) {
            if (Object.prototype.hasOwnProperty.call(formDetail.field_schema.properties, key)) {
              const prop = formDetail.field_schema.properties[key];
              fields.push({
                id: key,
                label: prop.title || key,
                type: prop.type
              });
            }
          }
        }

        return {
          id: node.id,
          name: node.data?.name || `Unnamed Form (${node.id})`,
          fields: fields
        };
      });

    const edges: FormEdge[] = edgesDataRaw;

    return { nodes, edges };

  } catch (error) {
    console.error("Failed to fetch forms data:", error);
    throw error;
  }
};