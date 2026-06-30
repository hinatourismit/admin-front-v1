import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import axios from "../../axios";
import { PageLoader } from "../../components";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { formatDate } from "../../utils";
import moment from "moment";

function VisaExtOrderDetailPage() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [guaranteeLogs, setQuaranteeLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { jwtToken } = useSelector((state) => state.admin);

    useEffect(() => {
        fetchVisaOrder();
    }, [id]);

    const fetchVisaOrder = async () => {
        try {
            console.log("fetching order...");
            setLoading(true);
            const response = await axios.get(`/visa/external/orders/${id}`, {
                headers: { authorization: `Bearer ${jwtToken}` },
            });
            setOrder(response?.data?.order);
            setQuaranteeLogs(response?.data?.guaranteeLogs);
            setLoading(false);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px]">
                    External Visa Single Details
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <Link
                        to="/accounts/manual-payment"
                        className="text-textColor"
                    >
                        External Visa
                    </Link>
                    <span>{">"} </span>
                    <span>Single</span>
                </div>
            </div>
            <div className="p-6">
                {loading ? (
                    <PageLoader />
                ) : (
                    <div className="bg-white rounded p-6 shadow-sm">
                        <h1 className="font-[600] flex items-center gap-[10px] text-[15px] mb-4">
                            <BsFillArrowRightCircleFill />
                            Single Visa Entry Details
                        </h1>

                        <Section title="General Info">
                            <DetailRow
                                label="Reference No"
                                value={order.referenceNo}
                            />
                            <DetailRow
                                label="External Order ID"
                                value={order.extOrderId}
                            />
                            <DetailRow
                                label="Record Time"
                                value={formatDate(order.recordTime)}
                            />
                            <DetailRow label="Status" value={order.status} />
                            <DetailRow label="Type" value={order.type} />
                            <DetailRow label="Type Dr" value={order.typeDr} />
                            <DetailRow label="Type Op" value={order.typeOp} />
                            <DetailRow label="UID" value={order.uid} />
                            <DetailRow label="Visa No" value={order.visaNo} />
                            <DetailRow
                                label="Visa Validity"
                                value={formatDate(order.visaValidity)}
                            />
                            <DetailRow
                                label="Last Date"
                                value={formatDate(order.lastDate)}
                            />
                            <DetailRow label="Source" value={order.source} />
                            <DetailRow label="Group" value={order.group} />
                            <DetailRow label="User" value={order.user} />
                        </Section>

                        <Section title="Personal Details">
                            <DetailRow
                                label="First Name"
                                value={order.firstName}
                            />
                            <DetailRow
                                label="Middle Name"
                                value={order.middleName}
                            />
                            <DetailRow
                                label="Last Name"
                                value={order.lastName}
                            />
                            <DetailRow
                                label="Passport No"
                                value={order.passportNo}
                            />
                            <DetailRow
                                label="Expiry"
                                value={formatDate(order.expiry)}
                            />
                            <DetailRow
                                label="Birth Date"
                                value={formatDate(order.birthDate)}
                            />
                            <DetailRow
                                label="Arrival Date"
                                value={formatDate(order.arrivalDate)}
                            />
                            <DetailRow
                                label="Request Date"
                                value={formatDate(order.requestDate)}
                            />
                            <DetailRow
                                label="Nationality"
                                value={order.nationality}
                            />
                            <DetailRow
                                label="Country"
                                value={order.country?.name || "-"}
                            />
                        </Section>

                        <Section title="Debtor & Reseller">
                            <DetailRow label="Debtor" value={order.debtor} />
                            <DetailRow
                                label="Debtor ID"
                                value={order.debtorId?._id || "-"}
                            />
                            <DetailRow
                                label="Reseller"
                                value={order.reseller?.companyName || "-"}
                            />
                        </Section>

                        <Section title="Debt">
                            <DetailRow label="Dr Title" value={order.drTitle} />
                            <DetailRow label="Debt" value={order.debt} />
                            <DetailRow label="Debt VAT" value={order.debtVat} />
                            <DetailRow
                                label="Debt Insurance"
                                value={order.debtInsurance}
                            />
                            <DetailRow
                                label="Debt Guarantee"
                                value={order.debtGuarantee}
                            />
                        </Section>

                        <Section title="Creditor & Vendor">
                            <DetailRow
                                label="Creditor"
                                value={order.creditor}
                            />
                            <DetailRow
                                label="Creditor ID"
                                value={order.creditorId?._id || "-"}
                            />
                            <DetailRow
                                label="Vendor"
                                value={order.vendor?.name || "-"}
                            />
                        </Section>

                        <Section title="Credit">
                            <DetailRow label="Cr Title" value={order.crTitle} />
                            <DetailRow label="Credit" value={order.credit} />
                            <DetailRow
                                label="Credit VAT"
                                value={order.creditVat}
                            />
                            <DetailRow
                                label="Credit Insurance"
                                value={order.creditInsurance}
                            />
                            <DetailRow
                                label="Credit Guarantee"
                                value={order.creditGuarantee}
                            />
                        </Section>

                        <Section title="Other Info">
                            <DetailRow label="Fine" value={order.fine} />
                            <DetailRow
                                label="Discounted FM"
                                value={order.discountedFm || "-"}
                            />
                            <DetailRow
                                label="Guarantee Applied"
                                value={
                                    order.stateGuaranteeApplied ? "Yes" : "No"
                                }
                            />
                            <DetailRow
                                label="Guarantee Reversed"
                                value={order.isGuaranteeReversed ? "Yes" : "No"}
                            />
                        </Section>
                        <Section title="Quarantee Reversed Info">
                            {guaranteeLogs?.map((l, i) => (
                                <>
                                    <DetailRow
                                        label="Reversed Debt Guarantee"
                                        value={l.data.debtGuarantee}
                                    />
                                    <DetailRow
                                        label="Reversed Credit Guarantee"
                                        value={l.data.creditGuarantee}
                                    />
                                    <DetailRow
                                        label="Reverser"
                                        value={l.reverser.name}
                                    />
                                    <DetailRow
                                        label="Reversed Date"
                                        value={moment(l.reverseDateTime).format(
                                            "DD/MM/YYYY"
                                        )}
                                    />
                                </>
                            ))}
                        </Section>
                    </div>
                )}
            </div>
        </div>
    );
}

export default VisaExtOrderDetailPage;

function Section({ title, children }) {
    return (
        <div className="mb-6">
            <h2 className="font-semibold text-gray-800 text-[14px] mb-2 border-b pb-1">
                {title}
            </h2>
            <div className="grid grid-cols-3 gap-4">{children}</div>
        </div>
    );
}

function DetailRow({ label, value }) {
    return (
        <div>
            <label htmlFor="">{label} * </label>
            <span className="block text-sm text-grayColor mt-1">
                {value ?? "-"}
            </span>
        </div>
    );
}
