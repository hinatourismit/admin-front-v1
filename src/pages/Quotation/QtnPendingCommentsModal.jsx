import React, { useRef } from "react";
import { MdClose } from "react-icons/md";
import { useHandleClickOutside } from "../../hooks";

function QtnPendingCommentsModal({ setIsModal, comment, commentTitle }) {
  const wrapperRef = useRef();
  useHandleClickOutside(wrapperRef, () => setIsModal(false));

  return (
    <div>
      <div className="fixed inset-0 w-full h-full bg-[#fff5] flex items-center justify-center z-20 ">
        <div
          ref={wrapperRef}
          className="bg-[#fff] w-full max-h-[90vh] max-w-[600px]  shadow-[0_1rem_3rem_rgb(0_0_0_/_18%)] overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-medium mb-2">{commentTitle} </h2>

            <button
              className="h-auto bg-transparent text-textColor text-xl"
              onClick={() => setIsModal(false)}
            >
              <MdClose />
            </button>
          </div>

          <div className="p-5">
            <h1 className="">{comment}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QtnPendingCommentsModal;
