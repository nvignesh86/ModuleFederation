import React from 'react';
const Header = React.lazy(() => import('app1/Header'));

const App = () => {
    return (
        <>
        <React.Suspense fallback="loading..." >
            <Header/>
        </React.Suspense>
        <div>Test App2</div>
        </>
    );
}
export default App;