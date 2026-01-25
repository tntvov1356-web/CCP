import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ViewState } from './types';
import Dashboard from './views/Dashboard';
import CategoryDetail from './views/CategoryDetail';
import AccountEditor from './views/AccountEditor';
import CategorySelector from './views/CategorySelector';
import AutoRecordEditor from './views/AutoRecordEditor';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({ type: 'DASHBOARD' });

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-black relative shadow-2xl overflow-hidden font-sans">
      <AnimatePresence>
        {viewState.type === 'DASHBOARD' && (
          <Dashboard key="dashboard" setViewState={setViewState} />
        )}
        
        {viewState.type === 'CATEGORY_DETAIL' && (
          <CategoryDetail 
            key="category-detail" 
            categoryId={viewState.categoryId} 
            setViewState={setViewState} 
          />
        )}

        {viewState.type === 'EDIT_ACCOUNT' && (
          <AccountEditor
            key="edit-account"
            accountId={viewState.accountId}
            categoryId={viewState.categoryId}
            setViewState={setViewState}
          />
        )}

        {viewState.type === 'SELECT_CATEGORY' && (
          <CategorySelector
            key="select-category"
            setViewState={setViewState}
          />
        )}

        {viewState.type === 'AUTO_RECORD' && (
          <AutoRecordEditor
            key="auto-record"
            accountId={viewState.accountId}
            setViewState={setViewState}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;