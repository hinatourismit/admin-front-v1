import { useState } from "react";
import useFormattedDate from "./useFormattedDate";

const useSeasonChange = (setPricing, seasons) => {
    const { formattedDate } = useFormattedDate();

    const handleSeasonChange = (e, index) => {
        const selectedSeason = seasons.find(
            (season) => season?._id.toString() === e.target.value.toString()
        );

        if (selectedSeason) {
            setPricing((prev) => {
                const updatedPricing = [...prev]; // Create a copy of the previous state array
                updatedPricing[index] = {
                    ...updatedPricing[index], // Create a copy of the object at the specified index
                    fromDate: formattedDate(selectedSeason?.fromDate),
                    toDate: formattedDate(selectedSeason?.toDate),
                };
                return updatedPricing; // Return the updated array as the new state
            });
        }
    };

    return [handleSeasonChange];
};

export default useSeasonChange;
