import type { GraphData, FormNode } from '../types';

export const getTransitiveDependencies = (graphData: GraphData, targetFormId: string): FormNode[] => {
  const dependencies: Set<string> = new Set();
  const queue: string[] = [targetFormId];

  while (queue.length > 0) {
    const currentFormId = queue.shift();
    if (!currentFormId) continue;

    const directDependencies = graphData.edges
      .filter(edge => edge.target === currentFormId)
      .map(edge => edge.source);

    for (const depId of directDependencies) {
      if (!dependencies.has(depId)) {
        dependencies.add(depId);
        queue.push(depId);
      }
    }
  }

  return Array.from(dependencies).map(depId => {
    const form = graphData.nodes.find(node => node.id === depId);
    if (!form) {
      console.warn(`Form with ID ${depId} not found in nodes.`);
      return { id: depId, name: `Unknown Form (${depId})`, fields: [] };
    }
    return form;
  });
};