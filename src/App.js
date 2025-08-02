import React, { useState, useRef } from 'react';
import './App.css'; // Assuming you have a CSS file for styling
import TestComponent from './TestComponent'; // Import the new component

/**
 * Main application component.
 * This component demonstrates a fixed version of the code that caused a Vercel build error.
 */
const App = () => {
    // State to track the current page number.
    const [currentPage, setCurrentPage] = useState(1);
    // A constant for the total number of pages in this example.
    const totalPages = 5;
    // A ref to a DOM element, used to scroll the view.
    const scrollableDivRef = useRef(null);

    /**
     * Handles the logic for changing the current page.
     * This function now has the correct syntax to prevent the "Parse Error."
     * @param {number} pageNumber The page number to navigate to.
     */
    const handlePageChange = (pageNumber) => {
        // The original error was a "Parse Error" due to a syntax issue here.
        // The corrected code includes the pageNumber variable before the comparison operator.
        if (pageNumber <= totalPages) {
            setCurrentPage(pageNumber);

            // This nested if statement checks if the ref exists before attempting to use it.
            if (scrollableDivRef.current) {
                // The original code was missing a closing parenthesis here.
                scrollableDivRef.current.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold">Vercel Build Error Fix</h1>
                <p className="text-lg text-gray-400">Fixed and ready to deploy!</p>
            </header>

            <main className="w-full max-w-2xl bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col space-y-4">
                {/* Scrollable Div with ref */}
                <div 
                    ref={scrollableDivRef} 
                    className="h-96 overflow-y-auto border border-gray-700 rounded-md p-4 bg-gray-700"
                >
                    <p>This is a scrollable div. The **`scrollIntoView`** function now has the correct syntax and will work as expected.</p>
                    <div className="h-48" /> {/* Spacer */}
                    <p>Scrolling to this point will now function correctly.</p>
                    <div className="h-48" /> {/* Spacer */}
                    <p>End of scrollable content.</p>
                </div>

                {/* The new component will render here */}
                <TestComponent />

                {/* Page Navigation Controls */}
                <div className="flex flex-col items-center space-y-2">
                    <p className="text-lg">Current Page: <span className="font-semibold text-green-400">{currentPage}</span></p>
                    <button 
                        onClick={() => handlePageChange(currentPage + 1)} 
                        className="bg-green-600 text-white px-6 py-3 rounded-md font-bold shadow-md hover:bg-green-700 transition-colors duration-200"
                    >
                        Go to Next Page
                    </button>
                </div>
            </main>
        </div>
    );
};

export default App;