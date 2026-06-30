import { BsEye } from "react-icons/bs";
import { formatDate } from "../../../utils";
import { Link, useNavigate } from "react-router-dom";

function AccountSOAListRow({ ledger, index }) {
    const navigate = useNavigate();
    return (
        <>
            <tr
                onClick={() => navigate(`/accounts/chart/ledger/${ledger._id}`)}
                key={index}
                className="border-b border-tableBorderColor cursor-pointer"
            >
                <td className="p-3 ">{formatDate(ledger?.date)}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.chartOfAccountId?.name}
                </td>{" "}
                <td className="p-3 uppercase"> {ledger?.productType}</td>
                <td className="p-3 uppercase"> {ledger?.description}</td>
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.drCr === "debit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {ledger?.drCr === "credit"
                        ? ledger?.totalAmount.toFixed(2)
                        : "-"}
                </td>{" "}
                <td className="p-3 uppercase">
                    {" "}
                    {ledger?.runningBalance?.toFixed(2)}
                </td>{" "}
            </tr>{" "}
        </>
    );
}

export default AccountSOAListRow;
