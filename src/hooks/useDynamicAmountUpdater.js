import { useCallback } from "react";

const useDynamicDetailsUpdater = (
    initialValues,
    setDetails,
    initialDetails
) => {
    const updateField = useCallback(
        (e, outerIndex, innerIndex, nestedKey) => {
            const updated = JSON.parse(JSON.stringify(initialValues)); // Deep copy
            // const updated = initialValues;

            const fieldName = e.target.name;
            const targetValue = Number(e.target.value);
            console.log(nestedKey, initialValues, "nested key");
            const initialQuantity = (() => {
                if (initialDetails) {
                    if (innerIndex !== undefined) {
                        return initialDetails[outerIndex]?.[nestedKey]?.[
                            innerIndex
                        ]?.quantity;
                    }
                    return initialDetails[outerIndex]?.quantity;
                }
                return undefined;
            })();

            const calculateAmounts = (item, newQuantity) => {
                const quantity = newQuantity || Number(item.quantity) || 1;
                const govtChargeAmount =
                    (Number(item.govtChargeAmount) /
                        (Number(item.quantity) || 1)) *
                    quantity;

                const totalAmount =
                    (Number(item.totalAmount) / (Number(item.quantity) || 1)) *
                    quantity;
                // const netAmount =
                //     (Number(item.netAmount) / (Number(item.quantity) || 1)) *
                //     quantity;
                const vat = Number(item.vat) || 5; // default 5%
                const vatAmount =
                    ((totalAmount - govtChargeAmount) / (100 + vat)) * vat; // VAT included in totalAmount

                const netAmount = totalAmount - govtChargeAmount - vatAmount;

                return {
                    govtChargeAmount,
                    netAmount,
                    vatAmount,
                    vat,
                    totalAmount,
                };
            };

            if (innerIndex !== undefined) {
                // Update inner detail
                const detail = updated[outerIndex][nestedKey][innerIndex];

                if (fieldName === "quantity") {
                    if (targetValue < 0) {
                        throw new Error("Quantity must be a positive value");
                    }

                    // if (Number(targetValue) > Number(initialQuantity)) {
                    //     throw new Error(
                    //         "Quantity must not exceed the initial quantity"
                    //     );
                    // }
                    const amounts = calculateAmounts(detail, targetValue);
                    updated[outerIndex][nestedKey][innerIndex] = {
                        ...detail,
                        ...amounts,
                        quantity: targetValue || 1,
                    };
                } else {
                    const amounts = calculateAmounts({
                        ...detail,
                        [fieldName]: targetValue,
                    });
                    updated[outerIndex][nestedKey][innerIndex] = {
                        ...detail,
                        [fieldName]: targetValue,
                        ...amounts,
                    };
                }
            } else {
                // Update outer item
                if (fieldName === "quantity") {
                    if (targetValue < 0) {
                        throw new Error("Quantity must be a positive value");
                    }

                    // if (Number(targetValue) > Number(initialQuantity)) {
                    //     throw new Error(
                    //         "Quantity must not exceed the initial quantity"
                    //     );
                    // }
                    console.log(outerIndex, "outerIndex");

                    console.log(updated[outerIndex], "...updated[outerIndex]");
                    const amounts = calculateAmounts(
                        updated[outerIndex],
                        targetValue
                    );
                    updated[outerIndex] = {
                        ...updated[outerIndex],
                        ...amounts,
                        quantity: targetValue || 1,
                    };
                } else {
                    const amounts = calculateAmounts({
                        ...updated[outerIndex],
                        [fieldName]: targetValue,
                    });
                    updated[outerIndex] = {
                        ...updated[outerIndex],
                        [fieldName]: targetValue,
                        ...amounts,
                    };
                }
            }

            setDetails(updated);
        },
        [initialValues, setDetails, initialDetails]
    );

    return updateField;
};

export default useDynamicDetailsUpdater;
