export default function GenderCheckbox({ onCheckboxChange, selectedGender }) {
  return (
    <div className="flex">
      <div className="form-control">
        <label
          className={`label gap-2 cursor-pointer ${
            selectedGender === "male" ? "selectd" : ""
          }  `}
        >
          <input
            type="checkbox"
            className="checkbox border-slate-500"
            checked={selectedGender === "male"}
            onChange={() => onCheckboxChange("male")}
          />
          <span className="label-text"> Male </span>
        </label>
      </div>
      <div className="form-control">
        <label
          className={`label gap-2 cursor-pointer ${
            selectedGender === "female" ? "selectd" : ""
          } `}
        >
          <input
            type="checkbox"
            className="checkbox border-slate-500"
            checked={selectedGender === "female"}
            onChange={() => onCheckboxChange("female")}
          />
          <span className="label-text">Female </span>
        </label>
      </div>
    </div>
  );
}
