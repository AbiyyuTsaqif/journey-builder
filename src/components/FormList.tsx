import React from 'react';
import type { FormNode } from '../types';

interface FormListProps {
  forms: FormNode[];
  onSelectForm: (form: FormNode) => void;
}

const FormList: React.FC<FormListProps> = ({ forms, onSelectForm }) => {
  return (
    <ul className="space-y-2">
      {forms.map(form => (
        <li key={form.id}>
          <button
            onClick={() => onSelectForm(form)}
            className="w-full p-3 text-left border border-gray-300 rounded-md bg-white hover:bg-blue-50 hover:border-blue-400 transition-all duration-200 text-gray-700 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            {form.name}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default FormList;