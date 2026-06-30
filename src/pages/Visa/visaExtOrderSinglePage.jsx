import { useNavigate } from "react-router-dom";

function VisaExtOrderSingleRow({ order }) {
    const navigate = useNavigate();

    return (
        <tr
            className="border-b border-tableBorderColor transition-all cursor-pointer hover:bg-[#f3f6f9] "
            onClick={() => navigate(`/visa/external-orders/${order?._id}`)}
        >
            <td className="p-3">{order?.referenceNo}</td>
            <td className="p-3 min-w-[250px]">{order?.type}</td>
            <td className="p-3 whitespace-nowrap">{order?.extOrderId}</td>
            <td className="p-3 whitespace-nowrap">
                {order?.reseller?.companyName}
            </td>
            <td className="p-3 whitespace-nowrap">{order?.vendor?.name}</td>

            <td className="p-3 whitespace-nowrap">{order?.status}</td>
        </tr>
    );
}

export default VisaExtOrderSingleRow;
