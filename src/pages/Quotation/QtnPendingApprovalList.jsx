import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { PageLoader, Pagination } from "../../components";
import axios from "../../axios";
import { useSelector } from "react-redux";
import { formatDate } from "../../utils";
import QtnPendingCommentsModal from "./QtnPendingCommentsModal";

function QtnPendingApprovalList() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const [quotations, setQuotations] = useState([]);
    const [filters, setFilters] = useState({
        limit: 10,
        skip: 0,
        total: 0,
    });
    const [isModal, setIsModal] = useState(false);
    const [comment, setComment] = useState("");
    const [commentTitle, setCommentTitle] = useState("");

    const { jwtToken } = useSelector((state) => state.admin);

    const fetchPendingQtns = async () => {
        try {
            setIsLoading(true);
            const res = await axios.get(
                `/quotations/pending-approval/list?limit=${filters.limit}&skip=${filters.skip}`,
                {
                    headers: { Authorization: `Bearer ${jwtToken}` },
                }
            );

            setQuotations(res.data);
            setFilters({
                ...filters,
                total: res.data.length,
            });
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const res = await axios.post(
                `/quotations/pending-approval/status/update/${id}`,
                {
                    status: status,
                },
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`,
                    },
                }
            );
            fetchPendingQtns();
            console.log(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const viewQuotation = (qtnNumber) => {
        window.open(`/quotations/${qtnNumber}`);
    };

    const viewVoucher = (voucherid) => {
        window.open(`/vouchers/v2/${voucherid}`);
    };

    useEffect(() => {
        fetchPendingQtns();
    }, []);

    return (
        <div>
            <div className="bg-white flex items-center justify-between gap-[10px] px-6 shadow-sm border-t py-2">
                <h1 className="font-[600] text-[15px] uppercase">
                    Quotation Approval
                </h1>
                <div className="text-sm text-grayColor">
                    <Link to="/" className="text-textColor">
                        Dashboard{" "}
                    </Link>
                    <span>{">"} </span>
                    <span>Quotation</span>
                    <span>{">"} </span>
                    <span>Approval</span>
                </div>
            </div>

            {isLoading ? (
                <div>
                    <PageLoader />
                </div>
            ) : (
                <div className="p-6">
                    <div className="bg-white rounded shadow-sm">
                        <div className="flex items-center justify-between border-b border-dashed p-4">
                            <h1 className="font-medium">Quotation Approval</h1>
                            {/* <div className="flex items-center gap-[15px]">
                                <form
                                    action=""
                                    className="flex items-center gap-[10px]"
                                >
                                    <input
                                        type="text"
                                        name="name"
                                        value={filters.name || ""}
                                        onChange={handleChange}
                                        placeholder="Search here..."
                                    />

                                    <button className="px-5">Search</button>
                                </form>
                                <Link to={`/visa/add`}>
                                    <button className="w-[120px] bg-orange-500">
                                        + Add Visa
                                    </button>
                                </Link>
                            </div> */}
                        </div>
                        {quotations?.length < 1 ? (
                            <div className="p-6 flex flex-col items-center">
                                <span className="text-sm text-grayColor block mt-[6px]">
                                    Oops.. No quotations found
                                </span>
                            </div>
                        ) : (
                            <div>
                                {quotations.length > 0 ? (
                                    <div>
                                        <table className="w-full">
                                            <thead className="bg-[#f3f6f9] text-grayColor text-[14px] text-left">
                                                <tr>
                                                    <th className="font-[500] p-3">
                                                        Index
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Quotation Number
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Voucher Number
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Date
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Applier Name
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Reason for change
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Change Comment
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Status
                                                    </th>
                                                    <th className="font-[500] p-3">
                                                        Actions
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {quotations?.map(
                                                    (qtn, index) => (
                                                        <tr
                                                            key={index}
                                                            className="bg-white border-b hover:bg-gray-50 "
                                                        >
                                                            <td className="p-3">
                                                                {index + 1}
                                                            </td>
                                                            <td
                                                                className="p-3 text-blue-500 cursor-pointer"
                                                                onClick={() => {
                                                                    viewQuotation(
                                                                        qtn
                                                                            ?.quotations
                                                                            ?.quotationNumber
                                                                    );
                                                                }}
                                                            >
                                                                #
                                                                {
                                                                    qtn
                                                                        ?.quotations
                                                                        ?.quotationNumber
                                                                }
                                                            </td>
                                                            {qtn.voucher
                                                                .length ? (
                                                                <td
                                                                    className="p-3 text-blue-500 cursor-pointer"
                                                                    onClick={() => {
                                                                        viewVoucher(
                                                                            qtn
                                                                                ?.voucher[0]
                                                                                ?._id
                                                                        );
                                                                    }}
                                                                >
                                                                    #
                                                                    {
                                                                        qtn
                                                                            ?.voucher[0]
                                                                            ?.voucherId
                                                                    }
                                                                </td>
                                                            ) : (
                                                                <td className="p-3 ">
                                                                    N/A
                                                                </td>
                                                            )}
                                                            <td className="p-3">
                                                                {formatDate(
                                                                    qtn?.createdAt
                                                                )}
                                                            </td>
                                                            <td className="p-3">
                                                                <div>
                                                                    <span>
                                                                        {" "}
                                                                        {
                                                                            qtn
                                                                                ?.applier[0]
                                                                                ?.name
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div className="text-sm ">
                                                                    <span>
                                                                        {" "}
                                                                        {
                                                                            qtn
                                                                                ?.applier[0]
                                                                                ?.email
                                                                        }
                                                                    </span>
                                                                </div>
                                                            </td>
                                                            <td className="p-3">
                                                                {qtn?.reason_for_change?.slice(
                                                                    0,
                                                                    8
                                                                )}
                                                                {qtn
                                                                    ?.reason_for_change
                                                                    ?.length >
                                                                8 ? (
                                                                    <span
                                                                        className="text-blue-500 cursor-pointer"
                                                                        onClick={() => {
                                                                            setIsModal(
                                                                                true
                                                                            );
                                                                            setCommentTitle(
                                                                                "Reason for changes"
                                                                            );
                                                                            setComment(
                                                                                qtn.reason_for_change
                                                                            );
                                                                        }}
                                                                    >
                                                                        ....more
                                                                    </span>
                                                                ) : (
                                                                    ""
                                                                )}
                                                            </td>
                                                            <td className="p-3">
                                                                {qtn?.changes_comments?.slice(
                                                                    0,
                                                                    8
                                                                )}
                                                                {qtn
                                                                    ?.changes_comments
                                                                    ?.length >
                                                                8 ? (
                                                                    <span
                                                                        className="text-blue-500 cursor-pointer"
                                                                        onClick={() => {
                                                                            setIsModal(
                                                                                true
                                                                            );
                                                                            setCommentTitle(
                                                                                "Comments for changes"
                                                                            );
                                                                            setComment(
                                                                                qtn?.changes_comments
                                                                            );
                                                                        }}
                                                                    >
                                                                        ....more
                                                                    </span>
                                                                ) : (
                                                                    ""
                                                                )}
                                                            </td>

                                                            <td
                                                                className={`p-3 text-orange-500`}
                                                            >
                                                                {qtn?.status}
                                                            </td>
                                                            <td className="p-3">
                                                                <div>
                                                                    <select
                                                                        name=""
                                                                        id=""
                                                                        onChange={(
                                                                            e
                                                                        ) => {
                                                                            updateStatus(
                                                                                qtn._id,
                                                                                e
                                                                                    .target
                                                                                    .value
                                                                            );
                                                                        }}
                                                                    >
                                                                        <option value="">
                                                                            Change
                                                                            Status
                                                                        </option>
                                                                        <option value="approved">
                                                                            Approved
                                                                        </option>
                                                                        <option value="approval-rejected">
                                                                            Reject
                                                                        </option>
                                                                    </select>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                            </tbody>
                                        </table>
                                        <div className="p-4">
                                            <Pagination
                                                total={filters.total}
                                                skip={filters.skip}
                                                limit={filters.limit}
                                                incOrDecSkip={(number) =>
                                                    setFilters({
                                                        ...filters,
                                                        skip: number,
                                                    })
                                                }
                                                updateSkip={(skip) =>
                                                    setFilters({
                                                        ...filters,
                                                        skip: skip,
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center flex justify-center items-center h-40">
                                        <h1 className="text-gray-500 text-lg ">
                                            Oops No Data Found!!
                                        </h1>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {isModal && (
                <QtnPendingCommentsModal
                    setIsModal={setIsModal}
                    comment={comment}
                    commentTitle={commentTitle}
                />
            )}
        </div>
    );
}

export default QtnPendingApprovalList;
