const usePricingChanging = (setPricing) => {
    const handleChange = (
        e,
        index,
        currentPricing,
        amountField,
        vatField,
        vatPercentage = 0.05
    ) => {
        const { name, value } = e.target;

        const updatedPricing = [...currentPricing];
        const updatedItem = {
            ...updatedPricing[index],
            [name]: value,
        };

        // If the changed field is the specified amount field, calculate the VAT dynamically
        if (name === amountField) {
            updatedItem[vatField] = (parseFloat(value) * vatPercentage).toFixed(
                2
            );
        }

        updatedPricing[index] = updatedItem;
        setPricing(updatedPricing); // Update state using the prop function
    };

    return [handleChange];
};

export default usePricingChanging;
