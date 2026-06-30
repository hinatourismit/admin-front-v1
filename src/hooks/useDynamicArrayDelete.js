import { useCallback } from 'react';

const useDynamicArrayDelete = (initialArray, setArray) => {
    const deleteItem = useCallback((outerIndex, innerIndex, nestedKey) => {
        setArray((prev) => {
            const updatedArray = [...prev]; // Create a copy of the previous state array

            if (nestedKey && innerIndex !== undefined) {
                // If nestedKey is provided and innerIndex is defined, delete from the nested array
                if (updatedArray[outerIndex]?.[nestedKey]) {
                    updatedArray[outerIndex] = {
                        ...updatedArray[outerIndex],
                        [nestedKey]: updatedArray[outerIndex][nestedKey].filter(
                            (_, i) => i !== innerIndex // Remove the specified nested item
                        ),
                    };
                }
            } else {
                // If innerIndex is not defined, delete the outer item
                return updatedArray.filter((_, i) => i !== outerIndex);
            }

            return updatedArray; // Return the updated array as the new state
        });
    }, [setArray]);

    return deleteItem;
};

export default useDynamicArrayDelete;
