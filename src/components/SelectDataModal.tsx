import React, { useState } from 'react';
import type { FormNode, PrefillMapping, FormField } from '../types';
import Modal from './Modal';

interface SelectDataModalProps {
  onClose: () => void;
  onSelectData: (mapping: PrefillMapping) => void;
  currentField: FormField;
  availableSourceForms: FormNode[];
  allForms: FormNode[];
}

const SelectDataModal: React.FC<SelectDataModalProps> = ({
  onClose,
  onSelectData,
  currentField,
  availableSourceForms,
  allForms
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const globalData = [
    { id: 'actionProp1', label: 'Action Property 1' },
    { id: 'clientOrgProp1', label: 'Client Org Property 1' }
  ];

  // Fungsi untuk mendapatkan semua fields dari sebuah form berdasarkan ID
  const getFormFieldsById = (formId: string) => {
    const form = allForms.find(f => f.id === formId);
    return form ? form.fields : [];
  };

  const filteredForms = availableSourceForms.filter(form =>
    form.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGlobalData = globalData.filter(item =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Modal onClose={onClose}>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Select data element to map for "<span className="text-blue-600">{currentField.label}</span>"</h3>
      <input
        type="text"
        placeholder="Q Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <h4 className="text-lg font-semibold text-gray-700 mb-3">Available data</h4>

      {/* Global Data */}
      <div className="mb-4 border border-gray-200 rounded-lg p-3">
        <div className="font-bold text-gray-800 mb-2">&gt; Global Properties</div>
        {filteredGlobalData.length > 0 ? (
          <ul className="list-none p-0 ml-4 space-y-1">
            {filteredGlobalData.map(item => (
              <li key={`global-${item.id}`}>
                <button
                  onClick={() => onSelectData({ sourceFormId: 'global', sourceFieldId: item.id })}
                  className="text-blue-600 hover:text-blue-800 hover:underline text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 ml-4">No global data found.</p>
        )}
      </div>

      {/* Forms Data (dependent forms) */}
      {filteredForms.map(form => (
        <div key={form.id} className="mb-4 border border-gray-200 rounded-lg p-3">
          <div className="font-bold text-gray-800 mb-2">&gt; {form.name}</div>
          <ul className="list-none p-0 ml-4 space-y-1">
            {getFormFieldsById(form.id).map(field => (
              <li key={`${form.id}-${field.id}`}>
                <button
                  onClick={() => onSelectData({ sourceFormId: form.id, sourceFieldId: field.id })}
                  className="text-blue-600 hover:text-blue-800 hover:underline text-left"
                >
                  {field.label} ({field.id})
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="flex justify-end mt-6">
        <button
          onClick={onClose}
          className="px-5 py-2 bg-gray-300 text-gray-800 rounded-md font-semibold hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 transition-colors duration-200"
        >
          CANCEL
        </button>
      </div>
    </Modal>
  );
};

export default SelectDataModal;