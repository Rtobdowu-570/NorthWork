import { CircleCheck } from "lucide-react";

// disabled = already applied
function ApplyButton({onClick, disabled}) {
  return (
    <>
      <button
        className={`btn btn--block ${disabled ? 'btn--applied' : 'btn--primary'}`}
        type="button"
        onClick={onClick}
        disabled={disabled}
      >
        {disabled ? (
          <>
            <CircleCheck className="icon" aria-hidden="true" />
            Applied
          </>
        ) : 'Apply now'}
      </button>
    </>
  )
}

export default ApplyButton;
