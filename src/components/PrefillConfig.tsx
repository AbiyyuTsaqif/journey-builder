import React, { useState } from 'react';
import type { FormNode, FormPrefillConfig, PrefillMapping, GraphData, FormField } from '../types';
import SelectDataModal from './SelectDataModal';
import PrefillFieldItem from './PrefillFieldItem'; // New component
import { getTransitiveDependencies } from '../utils/graphTraversal';

interface PrefillConfigProps {
  form: FormNode;
  prefillConfig: FormPrefillConfig;
  onUpdatePrefill: (formId: string, fieldId: string, mapping: PrefillMapping | null) => void;
  graphData: GraphData;
}

const PrefillConfig: React.FC<PrefillConfigProps> = ({ form, prefillConfig, onUpdatePrefill, graphData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFieldToConfigure, setCurrentFieldToConfigure] = useState<FormField | null>(null);

  const handleSelectData = (mapping: PrefillMapping) => {
    if (currentFieldToConfigure) {
      onUpdatePrefill(form.id, currentFieldToConfigure.id, mapping);
      setIsModalOpen(false);
      setCurrentFieldToConfigure(null);
    }
  };

  const handleClearPrefill = (fieldId: string) => {
    onUpdatePrefill(form.id, fieldId, null);
  };

  const handleOpenModal = (field: FormField) => {
    setCurrentFieldToConfigure(field);
    setIsModalOpen(true);
  };

  const availableSourceForms = getTransitiveDependencies(graphData, form.id);

  return (
    <div>
      <h3 className="text-2xl font-semibold text-gray-700 mb-4">Prefill Configuration for <span className="text-blue-600">{form.name}</span></h3>
      <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
        {form.fields.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {form.fields.map(field => (
              <PrefillFieldItem
                key={field.id}
                field={field}
                prefillMapping={prefillConfig[field.id]}
                onClearPrefill={() => handleClearPrefill(field.id)}
                onConfigurePrefill={() => handleOpenModal(field)}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No fields available for this form.</p>
        )}
      </div>

      {isModalOpen && currentFieldToConfigure && (
        <SelectDataModal
          onClose={() => setIsModalOpen(false)}
          onSelectData={handleSelectData}
          currentField={currentFieldToConfigure}
          availableSourceForms={availableSourceForms}
          allForms={graphData.nodes}
        />
      )}
    </div>
  );
};

export default PrefillConfig;