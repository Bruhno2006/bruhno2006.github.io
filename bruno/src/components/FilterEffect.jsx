import { useTheme } from "./hooks/useTheme";

function FilterEffect() {
  const { crt } = useTheme();

  if (crt !== "on") return null;

  return (
    <>
      <div className="filter-effect" />
      <div className="circle" />
      <div className="scan-bar" aria-hidden="true">
        <div className="scan" />
      </div>
    </>
  )
}

export default FilterEffect;