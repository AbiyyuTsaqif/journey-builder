import React from 'react';
import type { FormField, PrefillMapping } from '../types';

interface PrefillFieldItemProps {
  field: FormField;
  prefillMapping: PrefillMapping | null;
  onClearPrefill: () => void;
  onConfigurePrefill: () => void;
}

const PrefillFieldItem: React.FC<PrefillFieldItemProps> = ({
  field,
  prefillMapping,
  onClearPrefill,
  onConfigurePrefill,
}) => {
  return (
    <div className="flex justify-between items-center py-3">
      <span className="text-gray-700 font-medium">{field.label} (<span className="text-gray-500 text-sm">{field.id}</span>):</span>
      {prefillMapping ? (
        <div className="flex items-center bg-blue-100 rounded-full px-3 py-1">
          <span className="text-blue-800 text-sm font-semibold mr-2">
            Form {prefillMapping.sourceFormId}.{prefillMapping.sourceFieldId}
          </span>
          <button
            onClick={onClearPrefill}
            className="text-red-500 hover:text-red-700 font-bold text-lg leading-none p-1 rounded-full hover:bg-red-200 transition-colors duration-200"
            aria-label="Clear prefill"
          >
            &times;
          </button>
        </div>
      ) : (
        <button
          onClick={onConfigurePrefill}
          className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-semibold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200"
        >
          Configure Prefill
        </button>
      )}
    </div>
  );
};

export default PrefillFieldItem;