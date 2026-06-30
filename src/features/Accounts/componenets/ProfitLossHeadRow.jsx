import { useNavigate } from "react-router-dom";

function ProfitLossHeadRow({ entry, key, skip, index }) {
    const navigate = useNavigate();
    return (
        <tr
            onClick={() =>
                navigate(`/accounts/chart/statement/${entry?.chartAccountId}`)
            }
            key={key}
            className="border-b border-tableBorderColor cursor-pointer"
        >
            <td className="p-3 capitalize">{skip + index + 1}</td>
            {/* <td className="p-3">{entry?.referenceNo}</td> */}
            <td className="p-3 capitalize">{entry?.chartAccountName}</td>
            {/* {entry?.drCr === "credit" ? (
                <>
                    <td className="p-3">{0}</td>
                    <td className="p-3">
                        {entry?.totalAmount?.toFixed(2) || 0}
                    </td>
                </>
            ) : (
                <>
                    <td className="p-3">
                        {entry?.totalAmount?.toFixed(2) || 0}
                    </td>
                    <td className="p-3">{0}</td>
                </>
            )} */}

            <td className="p-3">
                {/* {entry?.totalDebitAmount?.toFixed(2) || 0} */}
            </td>
            <td className="p-3">
                {/* {entry?.totalCreditAmount?.toFixed(2) || 0} */}
            </td>
            <td className="p-3">{entry?.totalAmount?.toFixed(2) || 0}</td>
        </tr>
    );
}

export default ProfitLossHeadRow;
