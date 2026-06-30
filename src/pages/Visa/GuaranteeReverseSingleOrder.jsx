import { useNavigate } from "react-router-dom";

function GuaranteeReverseSingleOrder({ order, isSelected, toggleSelect }) {
    const navigate = useNavigate();

    return (
        <tr className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9] ">
            <td className="p-3">
                <input
                    type="checkbox"
                    className="w-[25%]"
                    checked={isSelected}
                    onChange={toggleSelect}
                />
            </td>
            <td
                onClick={() => navigate(`/visa/external-orders/${order?._id}`)}
                className="p-3"
            >
                {order?.referenceNo}
            </td>
            {/* <td className="p-3 min-w-[250px]">{order?.type}</td> */}
            <td
                onClick={() => navigate(`/visa/external-orders/${order?._id}`)}
                className="p-3 whitespace-nowrap"
            >
                {order?.extOrderId}
            </td>
            {/* <td className="p-3 whitespace-nowrap">
                {order?.reseller?.companyName}
            </td>
            <td className="p-3 whitespace-nowrap">{order?.vendor?.name}</td>

            <td className="p-3 whitespace-nowrap">{order?.status}</td> */}
        </tr>
    );
}
export default GuaranteeReverseSingleOrder;
