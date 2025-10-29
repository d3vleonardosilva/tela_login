import React from "react";
import { CustomButton } from "./CustomButton";
import { ForgotPasswordLink } from "./ForgotPasswordLink";

interface FormActionsProps {
  buttonText?: string;
  buttonClassName?: string;
  linkClassName?: string;
  onButtonClick?: () => void;
}

export const FormActions: React.FC<FormActionsProps> = ({
  buttonText = "Ingresar",
  buttonClassName = "ml-4 px-4 py-2 text-sm bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg font-semibold hover:opacity-90 transition",
  linkClassName = "",
  onButtonClick,
}) => {
  return (
    // On small screens stack vertically, on md+ show inline
    <div className="mb-4 w-full">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-2 md:mb-0">
          <ForgotPasswordLink className={linkClassName} />
        </div>
        <div>
          <CustomButton
            text={buttonText}
            type="submit"
            className={buttonClassName}
            onClick={onButtonClick}
          />
        </div>
      </div>
    </div>
  );
};
