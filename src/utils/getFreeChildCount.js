function getFreeChildCount({
    childrenAges = [],
    childFree,
    infantFree,
    childAgeLimit,
    infantAgeLimit,
}) {
    let freePax = 0;

    for (const age of childrenAges) {
        // Infant free
        if (
            infantFree &&
            infantAgeLimit !== undefined &&
            age <= infantAgeLimit
        ) {
            freePax++;
            continue;
        }

        // Child free
        if (childFree && childAgeLimit !== undefined && age <= childAgeLimit) {
            freePax++;
        }
    }

    return freePax;
}

export default getFreeChildCount;
