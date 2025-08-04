// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import { useEffect, useState } from 'react';
import { fetchFormsData } from './api/forms';
import type { GraphData, FormNode, FormPrefillConfig, PrefillMapping } from './types';
import FormList from './components/FormList';
import PrefillConfig from './components/PrefillConfig';

function App() {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [selectedForm, setSelectedForm] = useState<FormNode | null>(null);
  const [prefillConfigs, setPrefillConfigs] = useState<{ [formId: string]: FormPrefillConfig }>({});

  useEffect(() => {
    const getForms = async () => {
      const data = await fetchFormsData() as GraphData;
      setGraphData(data);
      // Inisialisasi prefillConfigs untuk Form D sebagai contoh awal
      setPrefillConfigs(prevConfigs => ({
        ...prevConfigs,
        'formD': {
          'dynamic_checkbox_group': null,
          'dynamic_object': null,
          'email': { sourceFormId: 'formA', sourceFieldId: 'email' }
        }
      }));
    };
    getForms();
  }, []);

  const handleFormSelect = (form: FormNode) => {
    setSelectedForm(form);
    if (!prefillConfigs[form.id]) {
      setPrefillConfigs(prev => ({
        ...prev,
        [form.id]: form.fields.reduce((acc, field) => ({ ...acc, [field.id]: null }), {})
      }));
    }
  };

  const handleUpdatePrefill = (formId: string, fieldId: string, mapping: PrefillMapping | null) => {
    setPrefillConfigs(prevConfigs => ({
      ...prevConfigs,
      [formId]: {
        ...prevConfigs[formId],
        [fieldId]: mapping
      }
    }));
  };

  if (!graphData) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl text-gray-700">
        Loading forms...
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8 font-sans"> {/* Tambahkan padding responsif */}
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8">Journey Builder Forms</h1> {/* Ukuran teks responsif */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-7xl mx-auto bg-white shadow-xl rounded-xl p-4 sm:p-6 lg:p-8"> {/* Lebar maksimum dan padding responsif */}
        {/* Kolom Daftar Formulir */}
        <div className="w-full lg:w-1/3 border-b lg:border-r lg:border-b-0 border-gray-200 pb-6 lg:pb-0 lg:pr-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4">Available Forms</h2>
          <FormList forms={graphData.nodes} onSelectForm={handleFormSelect} />
        </div>

        {/* Kolom Konfigurasi Prefill */}
        <div className="w-full lg:w-2/3 pt-6 lg:pt-0 lg:pl-6">
          {selectedForm ? (
            <PrefillConfig
              form={selectedForm}
              prefillConfig={prefillConfigs[selectedForm.id] || {}}
              onUpdatePrefill={handleUpdatePrefill}
              graphData={graphData}
            />
          ) : (
            <div className="text-gray-500 text-base sm:text-lg flex items-center justify-center h-full min-h-[200px] lg:min-h-0"> {/* Tinggi minimum untuk mobile */}
              Select a form to view/edit prefill configuration.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
